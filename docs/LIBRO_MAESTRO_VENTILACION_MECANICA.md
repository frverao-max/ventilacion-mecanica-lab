# LIBRO MAESTRO — VENTILACIÓN MECÁNICA LAB (Íntegro Sin Recortes)

> **Compilado automáticamente:** 2026-12-16 · **Repositorio:** `frverao-max/ventilacion-mecanica-lab`
> **Alcance:** 9 Partes · 15 documentos técnicos · 82 corridas empíricas CSV · 10 archivos completos de código fuente (11,240 líneas sin recortes).
> **Regenerable con:** `python3 scripts/compile_master_book.py`

---

## Índice Maestro

- **PARTE I · Ingreso a GitHub, Arquitectura y Fichas de Evolución del Proyecto**
  - 1.1 Guía paso a paso para ingresar y trabajar en GitHub y GitHub Pages
  - 1.2 Fichas de Evolución Completa del Proyecto (Historial de Commits v1.0 → Actual)
  - 1.3 Auditoría de Duplicidades, Confiabilidad Científica y Aprendizajes
- **PARTE II · Ingeniería Inversa de los 8 Ecosistemas / 9 Simuladores Externos**
  - 2.1 Matriz Comparativa Global de los 8 Ecosistemas (9 Simuladores)
  - 2.2 xLung Live & Classic (xlung.net)
  - 2.3 RTMaven Mechanical Ventilator Simulator (sim.rtmaven.com)
  - 2.4 Society of Mechanical Ventilation — SMV Vento y Ben Fabry
  - 2.5 ICU 360 Ventilator OS (icu360.in)
  - 2.6 Vanderbilt CANVENT / SAVE-ME (math.vanderbilt.edu)
  - 2.7 VentEducation / VentSim (venteducation.com)
  - 2.8 TracingsMD — Motor Pulse (tracingsmd.com)
  - 2.9 Open Vent Sim v3.12 MIT (github.com/fedebarra/open-vent-sim)
  - 2.10 Dataset Empírico Completo: 51 Corridas Entrada → Salida
- **PARTE III · Todas las Combinaciones de Variables y Respuestas (Causa → Efecto)**
  - 3.1 Matriz Maestra de Combinaciones, Modos, Asincronías y Ecuaciones
- **PARTE IV · Fisiología y Fisiopatología del Sistema Respiratorio**
  - 4.1 Fisiología y Física Respiratoria Completa
  - 4.2 Fisiopatología de Entidades Clínicas y Combinaciones Estructurales
- **PARTE V · Modo APRV y Estrategia TCAV™ en Profundidad**
  - 5.1 Revisión Sistemática y Crítica del Modo APRV (1987–2026)
  - 5.2 Auditoría Experimental en Vivo de 5 Simuladores Externos de APRV
  - 5.3 Dataset Completo: 31 Corridas Empíricas de APRV en Vivo
- **PARTE VI · Hoja de Ruta Fase 2 e Integración en Tu Futura Página Web**
  - 6.1 Hoja de Ruta Fase 2 (Mejoras Priorizadas)
  - 6.2 Códigos Listos para Pegar en Tu Futura Página Web (Tarjetas + Iframe)
- **PARTE VII · Estética, Dirección de Arte, Identidad Visual y Galería**
  - 7.1 Identidad Visual Consolidada (5 Estilos + 6 Controles)
  - 7.2 Galería Visual de Referencias de Arte (Imágenes Reales)
- **PARTE VIII · Glosario Completo de Siglas en Ventilación Mecánica y APRV**
  - 8.1 Glosario Exhaustivo de Siglas y Términos
- **PARTE IX · CÓDIGO FUENTE ÍNTEGRO · Los 10 Archivos Completos del Ecosistema (11,240 Líneas Sin Recortes)**
  - `assets/vm-design-system.css` (434 líneas)
  - `assets/vm-controls-engine.js` (458 líneas)
  - `pb980/index.html` (2,363 líneas)
  - `aprv-basico/index.html` (2,271 líneas)
  - `aprv/index.html` (2,111 líneas)
  - `index.html` (2,483 líneas)
  - `data/simuladores_catalogo.json` (164 líneas)
  - `data/experimentos_respuestas.csv` (52 líneas)
  - `data/experimentos_aprv_externos.csv` (32 líneas)
  - `scripts/compile_master_book.py` (872 líneas)

---


---

# PARTE I · Ingreso a GitHub, Arquitectura y Fichas de Evolución del Proyecto

> Puerta de entrada desde cero para operar el repositorio en cualquier PC o celular, mapa de arquitectura y registro cronológico completo de todas las versiones construidas (v1.0 → actual).


## 1.1 Guía paso a paso para ingresar y trabajar en GitHub y GitHub Pages


GitHub es tu repositorio maestro en la nube con historial infinito de versiones y publicación web gratuita (**GitHub Pages**). Todo vive en tu cuenta **`frverao-max`**.

### Cómo entrar desde cualquier PC o celular
1. Ingresa a **https://github.com** e inicia sesión con tu cuenta **`frverao-max`**.
2. Abre tu repositorio maestro: **https://github.com/frverao-max/ventilacion-mecanica-lab**
3. **Leer apuntes online:** entra a `docs/` y haz clic en cualquier archivo `.md`.
4. **Descargar Word (`.docx`) o Excel (`.csv`):** entra a `word/` o `data/`, haz clic en el archivo y pulsa **Download raw file**.
5. **Editar en la nube sin instalar nada:** estando en el repositorio en GitHub, presiona la tecla **`.` (punto)** para abrir el editor completo `github.dev`.
6. **Recompilar este Libro Maestro tras futuros cambios:** ejecuta `python3 scripts/compile_master_book.py`.

### Mapa de URLs públicas activas en GitHub Pages
| Módulo | Carpeta / Archivo | URL Pública HTTPS | Público |
| --- | --- | --- | --- |
| **Simulador 1 · Beca** | `pb980/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/pb980/` | Clases de beca (PB-980 / Hamilton, PEEP auto-reclutamiento) |
| **Simulador 2 · APRV 5 Pasos** | `aprv-basico/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-basico/` | Aprendizaje guiado desde Pulmón Sano → SDRA → APRV |
| **Simulador 3 · APRV UCI Pro** | `aprv/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/aprv/` | Entrenamiento UCI (PIA/Ptp, POCUS VD, DO₂, Drop & Stretch) |
| **Simulador 4 · General 6 Modos** | `index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/` | Laboratorio integral (VCV, PCV, PRVC, PSV, CPAP, APRV) |
| **Libro Maestro Interactivo** | `libro/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/libro/` | Este Libro completo con barra lateral, buscador y código |
| **Estudio Visual (Interno)** | `estilo/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/estilo/` | Uso privado para explorar paletas y controles |



## 1.2 Fichas de Evolución Completa del Proyecto (Historial de Commits v1.0 → Actual)

Registro completo y transparente de los **43 hitos (commits)** que construyeron el ecosistema desde la ingeniería inversa inicial hasta el sistema de diseño propio y este Libro Maestro:

| # | Commit | Fecha | Hito / Cambio Realizado |
| --- | --- | --- | --- |
| 1 | `b6416b0` | 2026-12-16 | Initial commit |
| 2 | `31824d4` | 2026-12-16 | Add complete 7-simulator reverse-engineering knowledge base, datasets, and v2.0 interactive ventilator simulator |
| 3 | `f0b8e2e` | 2026-12-16 | Add full source-code reverse-engineering of fedebarra/open-vent-sim v3.12.0 (docs/09_open_vent_sim.md) and update global matrices/datasets |
| 4 | `d34e0d9` | 2026-12-16 | Add respiratory physiology treatise (10), structural pathophysiology & overlaps (11), and systematic critical review of APRV (12) |
| 5 | `c5d9e7e` | 2026-12-16 | Add dedicated interactive APRV / TCAV dual-compartment simulator (aprv/index.html) |
| 6 | `8b8d335` | 2026-12-16 | Add Word docs, 31-run external APRV audit, acronym glossary, and APRV v2.0 didactic simulator |
| 7 | `96b9ef9` | 2026-12-16 | Add Puritan Bennett PB-980 Beca physiological simulator with auto-PEEP curve and FR-CO2 paradox |
| 8 | `145dc55` | 2026-12-16 | Add 4-level progressive visual APRV Paso a Paso interactive guide |
| 9 | `7374e76` | 2026-12-16 | Redesign APRV Paso a Paso and PB-980 Beca as zero-scroll 3-column parallel medical cockpits with calm clinical palette |
| 10 | `3a6e63b` | 2026-12-16 | feat(pb980): add PB-980/Hamilton switcher, Dynamic Lung & live SpO2/CO2/PEEP titration trend |
| 11 | `2027434` | 2026-12-16 | feat(pb980): living 3-zone alveolar+RBC animation, tactile controls, live delta monitor |
| 12 | `3ce28f3` | 2026-12-16 | feat(aprv): rebuild standalone APRV/TCAV simulator with living 3-zone lung, RBCs, Pendelluft & tactile controls |
| 13 | `a7b0b1e` | 2026-12-16 | feat(pb980): add interactive live spotlight badges, on-canvas pointing arrows & numbered cause-effect guide |
| 14 | `a17bbae` | 2026-12-16 | Add live Capnography (EtCO2 + CO2 gradient), floating mouse-hover tooltips, and Todas las curvas menu (10s/15s/30s) to PB-980 and APRV |
| 15 | `3f2dfb7` | 2026-12-16 | Add left-panel Live Change Impact Feed, intuitive anatomical Trachea/Alveoli/Blood-Vessel visual, and plain-Spanish VD/VT & Shunt labels |
| 16 | `09a552f` | 2026-12-16 | Add 100% mouse-hover acronym-first popovers across every card, control, button, waveform, and living-lung zone in APRV and PB-980 |
| 17 | `0bad454` | 2026-12-16 | Redesign Gasometry visor with visual normal-range gauges, live diagnosis + ventilator action banner, 4-quadrant Acid-Base map, and acronym-first hover popovers |
| 18 | `ca937fe` | 2026-12-16 | Add redirect from aprv-paso-a-paso/ to aprv-basico/ |
| 19 | `08f6c47` | 2026-12-16 | feat(general): add 100% acronym-first hover popovers, live change impact feed, and monitor card flash emphasis |
| 20 | `3a8ec11` | 2026-12-16 | fix(ui): fix Living Lung diaphragm/tooltip overlap, improve panel spacing, and add A/A+/A++ font-size toggle across all 4 simulators |
| 21 | `7d89fbd` | 2026-12-16 | feat(abg): add xLung-style always-visible collapsible Gasometría color-alert card across General, PB-980, and APRV |
| 22 | `8376453` | 2026-12-16 | feat(aprv): integrate ICU APRV/TCAV manual (PIA/Ptp Pac A vs B, DO2, RV POCUS, Focal ARDS, Drop & Stretch, 3-tab Perlas modal) |
| 23 | `9875e21` | 2026-12-16 | feat(aprv-basico): complete physiology-first redesign (release phase visual, 4-knob cycle calculator, real L/min 75% cut + live alveolus, anatomical dangers, hover popovers & live change explainer) |
| 24 | `3d6f822` | 2026-12-16 | feat(aprv-basico): replace simple ovals with artistic anatomical lung meshes (Mead hexagonal alveoli, bronchial tree, capillary RBCs, muscular diaphragm & beating heart) |
| 25 | `c20265f` | 2026-12-16 | fix(ui): lock root 16px rem layout and scale typography only on A+/A++ with anti-jitter heights & tabular-nums across all 4 simulators |
| 26 | `971af19` | 2026-12-16 | feat(estilo): add interactive Visual Identity Style Studio with 4 original non-AI aesthetics, font/geometry/lung-art mixer |
| 27 | `e0ca515` | 2026-12-16 | feat(estilo): add 4 Anime & Game UI identities (Ghibli Watercolor, NERV/Evangelion HUD, Zelda Sheikah AAA, Persona/Manga Cel-Shading) with bespoke lung art |
| 28 | `4609f83` | 2026-12-16 | feat(tipografia): add interactive 12-font clinical Typography Specimen Lab with dark/light toggle, zoom, category filter & favorites |
| 29 | `e063fcd` | 2026-12-16 | feat(tipografia): add EMCrit sketched slab-serif family (Fredericka the Great, Cabin Sketch, Special Elite, Zilla Slab) & cobalt blueprint mode |
| 30 | `88716b3` | 2026-12-16 | feat(tactico): build authentic DMC5 x DOOM interactive titanium HUD simulator with rotary tachometers, 3D translucent thorax visor, curved LED arcs & dual oscilloscope |
| 31 | `4d5ea91` | 2026-12-16 | chore: remove unrequested tactico prototype |
| 32 | `40edec6` | 2026-12-16 | feat(estilo): rebuild as orderly 7-row modular Visual Identity Configurator (BG, Palette, Ink, Typography, Mono, Shapes, Controls, 6 Lung Styles + Copy Recipe) |
| 33 | `5e66b2a` | 2026-12-16 | feat(estilo): expand with 8 curated warm/dark combos, 10 backgrounds, 12 palettes & 5 redesigned interactive control systems (Braun dial, keypad, faders, segments, tachometer) |
| 34 | `d55d102` | 2026-12-16 | feat(estilo): upgrade to 4-tab total personalization studio (16 recipes, custom color pickers, 6 textures, 14 fonts, 7 controls, 5 waveform styles, app pack selector & 3 favorite slots) |
| 35 | `49a964d` | 2026-12-16 | feat(estilo): expand to 42 fonts (27 display + 8 body + 7 mono), 24 recipes, 20 backgrounds, 24 palettes, 6-channel picker & 12 redesigned interactive controls |
| 36 | `92188f0` | 2026-12-16 | feat(estilo): add live Grafito & Tinta Comic-Ink theme (SoR4 style), hand-inked anatomical lung, Mix Grafito hybrid control (heat dial + metallic rail + energy bar) & dual-spark waveform |
| 37 | `f134254` | 2026-12-16 | feat(design): apply Pergamino & Jade identity (Outfit + Jakarta + IBM Mono + Grain + Organic 18px + Day/Night), Acuarela Botánica lungs & 11-control live switcher (Braun Dial default) across all 4 official simulators |
| 38 | `b0e448f` | 2026-12-16 | feat(design): update all 4 simulators to Linen + Jade/Ochre, Flat Bold borders, Fraunces/Barlow/IBM Mono, Pure Crisp ink, Pill-Card 26px & Barra Táctil Directa default + 6-control pack (incl. Mix Grafito) |
| 39 | `d8003d9` | 2026-12-16 | feat(design): add 5 selectable Estudio Total visual styles (Lino & Jade, Pergamino & Jade, Noche Cálida & Menta, Grafito & Tinta Cómic, Grafito Boceto Claro) inside all 4 simulators |
| 40 | `aa080ce` | 2026-12-16 | feat(aprv-basico): start with Pulmón Sano first -> SDRA -> APRV, add Qué es/Origen/Por qué/Cuándo SÍ-NO foundation, and optimize 5-step flow |
| 41 | `8503278` | 2026-12-16 | docs(audit): add comprehensive Word audit report (duplicates, reliability, lessons learned & web integration) |
| 42 | `5833e61` | 2026-12-16 | docs(book): add Master Manual book (.docx) with GitHub guide, full inventory, physiology, APRV, art gallery & web embed code |
| 43 | `2da4933` | 2026-12-16 | docs(libro): compile full Master Book (.docx + interactive /libro/ web reader with 110-entry left sidebar index) |


## 1.3 Auditoría de Duplicidades, Confiabilidad Científica y Aprendizajes


### Auditoría honesta de duplicidades detectadas
- **Duplicidad real a limpiar en Fase 2:** `simulator/index.html` es copia espejo de `index.html` (difieren en 2 líneas `./assets/` vs `../assets/`). Recomendación: reemplazar `simulator/index.html` por una redirección de 10 líneas hacia `../`.
- **Alias sano:** `aprv-paso-a-paso/index.html` (358 bytes) redirige limpiamente a `aprv-basico/`.
- **Herramienta absorbida:** `tipografia/index.html` quedó integrada dentro de las 45 fuentes de `estilo/index.html`.
- **Diferenciación real de los 4 simuladores:** cada uno atiende un nivel pedagógico distinto (`pb980/` Beca, `aprv-basico/` Cero→TCAV, `aprv/` UCI Pro, `index.html` 6 Modos).

### Confiabilidad científica y técnica (verificada en Node.js: 0 errores, 299 tooltips OK)
- **Nivel A · Ecuaciones exactas de fisiología:** gas alveolar ($P_AO_2$), ventilación alveolar ($PaCO_2$), Henderson-Hasselbalch por bisección, curva Hb-O₂ con efecto Bohr + shunt (`CcO2/CaO2`), ecuación de movimiento, $\tau = R \cdot C$, decaimiento $e^{-t/\tau}$, $P_{\text{media}}$ APRV y $P_{tp} = P_{\text{alv}} - P_{\text{pl}}$.
- **Nivel B · Modelos fenomenológicos calibrados:** umbral de sobredistensión en `pb980/` (`PEEP 18`) y acoplamiento `PIA → Ppl / Pendelluft / POCUS VD` en `aprv/`. Fieles en lógica fisiológica; no sustituyen un modelo multifísico 3D/CFD ni un dispositivo médico.
- **Nivel C · Esquemas didácticos visuales:** Pasos 1, 2 y 5 de `aprv-basico/` (estilizados para comprensión en 5 segundos; Pasos 3 y 4 son fórmulas exactas).



---

# PARTE II · Ingeniería Inversa de los 8 Ecosistemas / 9 Simuladores Externos

> Todo el aprendizaje completo extraído de cada una de las páginas y simuladores que nos entregaste para analizar — sin recortes — más la tabla empírica de 51 corridas entrada → salida.


## 2.1 Matriz Comparativa Global de los 8 Ecosistemas (9 Simuladores)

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


## 2.2 xLung Live & Classic (xlung.net)

Este documento constituye la base de conocimiento completa extraída mediante inspección interactiva e ingeniería inversa de las plataformas públicas de **xLung** (`xlung.net/en/simulators`, `trainer.xlung.net/xlung/demo?lang=en` y `simulators.xlung.net/en/xlung/demo`), integrada con el modelo físico-fisiológico exacto de mecánica respiratoria, intercambio gaseoso y equilibrio ácido-base utilizado para construir nuestro simulador didáctico interactivo.

---

## 1. Ecosistema y Arquitectura de xLung

### 1.1 Simuladores identificados en `xlung.net`
| Plataforma | URL pública | Enfoque didáctico | Soporte |
| :--- | :--- | :--- | :--- |
| **Xlung Live (2.0)** | `trainer.xlung.net/xlung/demo?lang=en` | Simulador completo de ventilación mecánica en tiempo real con curvas, gasometría, nomograma ácido-base, pulmón animado, banco de asincronías y `Xpharma` | Escritorio, móvil y tablet |
| **Xlung Classic** | `simulators.xlung.net/en/xlung/demo` | Interfaz clásica de paneles simultáneos (Paciente, Gasometría, Gráficos, Monitores y Ventilador) | Escritorio |
| **Physiolung** | `simulators.xlung.net/en/physiolung/demo` | Fisiología respiratoria básica: mecánica ventilatoria, trabajo respiratorio, intercambio gaseoso y equilibrio ácido-base | Escritorio |
| **Oxylung** | `simulators.xlung.net/en/oxylung/demo` | Oxigenoterapia con múltiples dispositivos de entrega de $\text{O}_2$ en EPOC, crisis asmática, neumonía y trastornos metabólicos | Escritorio |
| **Xlung Trainer 3.0** | `xlung.net/en/trainer` | Entrenamiento estructurado en 4 pasos (Elegir caso $\rightarrow$ Leer escenario $\rightarrow$ Ajustar ventilador $\rightarrow$ Comparar contra clave experta) | Web |

### 1.2 Arquitectura observada e ingeniería inversa del esquema de estado
* **Motor cliente-servidor**: la versión demo limita la sesión continua a ~3 minutos (tras lo cual muestra `Connection lost. Reconnecting…`), confirmando que el integrador fisiológico de xLung Live ejecuta en servidor y transmite las muestras de curvas y métricas al cliente web.
* **Esquema de estado exportable (`simulation.xlg`)**: al inspeccionar el archivo de configuración descargable del demo se confirmaron los campos exactos del modelo de estado:
  * **Paciente**: `gender`, `age`, `height`, `weight`, `temperature`, `airwayResistance`, `lungCompliance`, `deadSpaceVentilation` ($V_{DA}/V_T$), `deadSpace` ($V_D/V_T$), `basalShunt`, `peepTarget`, `position.name`, `metabolicStatus`, `altitude`, `leak`, y bloque de esfuerzo muscular (`intensity` = $P_{\text{mus}}$, `frequency` = $f_{\text{neural}}$, `duration` = $T_{\text{mus}}$).
  * **Ventilador**: modo (`VCV`, `PCV`, `PSV`, `CPAP`), `volume`, `frequency`, `flow`, `pattern`, `pressure` ($\Delta P$), `inspiratoryTime`, `riseTime`, `supportPressure`, `endOfCycle`, `peep`, `fio2`, `inspiratoryPause`, `expiratoryPause`, `syncTrigger` (`FLOW` o `PRESSURE`).
  * **Alarmas**: límites mínimo y máximo para volumen, presión en vía aérea, frecuencia, apnea, $\text{SpO}_2$, FC, $\text{EtCO}_2$ y FR.

```mermaid
flowchart LR
    V["Controles del Ventilador\n(Modo, VT/ΔP/PS, FR, Flujo, PEEP, FiO₂, Trigger, Ciclado)"] --> M["Motor de Mecánica Respiratoria\nP_aw(t) + P_mus(t) = R_aw·V̇(t) + V(t)/C_st + PEEP_tot"]
    P["Fisiología del Paciente\n(Raw, Cst, Pmus, f_neural, Tmus, VD/VT, Shunt, Altitud, BE, Postura)"] --> M
    M --> W["Curvas y Bucles en Tiempo Real\nP_aw(t), P_alv(t), P_mus(t), Flujo(t), Volumen(t), Capnografía(t), Bucles P-V / F-V"]
    M --> K["Mecánica y Trabajo\nPpico, Pmeseta, ΔP, PEEPtot, Auto-PEEP, τ, P0.1, WOB, PTP, RSBI, Poder Mecánico"]
    K --> G["Intercambio Gaseoso y Ácido-Base\nVA → PaCO₂ → pH/HCO₃⁻ (Davenport)\nPAO₂ + Shunt Berggren → PaO₂/SaO₂/SpO₂"]
    G --> A["Monitorización, Alarmas y Tutor Didáctico\nSignos vitales, ABG, Pulmón animado, Alertas clínicas"]
```

---

## 2. Catálogo Exhaustivo de Modos Ventilatorios y Variables de Control

### 2.1 Los 4 modos ventilatorios (todos activos en el demo)
| Modo | ID interno | Variable de control | Disparo (Trigger) | Límite | Ciclado (Fin de inspiración) | Controles activos |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **A/C VCV** | `VCV` | Volumen / Flujo | Tiempo (FR) o Paciente (Flujo/Presión) | Flujo y onda de flujo | Volumen ($V_T$) + Pausa insp. | `Volume`, `RR`, `Flow`, `Flow wave`, `PEEP`, `FiO₂`, `Insp. Pause`, `Exp. Pause`, `Sensitivity` |
| **A/C PCV** | `PCV` | Presión ($\Delta P$) | Tiempo (FR) o Paciente (Flujo/Presión) | Presión ($\text{PEEP} + \Delta P$) | Tiempo ($T_i$) + Pausa insp. | `ΔP`, `RR`, `Insp. Time`, `Rise Time`, `PEEP`, `FiO₂`, `Insp. Pause`, `Exp. Pause`, `Sensitivity` |
| **PSV** | `PSV` | Presión ($\text{PS}$) | Paciente (Flujo/Presión) | Presión ($\text{PEEP} + \text{PS}$) | Flujo (% del flujo pico: `Cycling-off`) | `PS`, `Rise Time`, `Cycling-off`, `PEEP`, `FiO₂`, `Insp. Pause`, `Exp. Pause`, `Sensitivity` |
| **CPAP** | `CPAP` | Presión continua basal | Espontáneo puro ($P_{\text{mus}}$) | Presión basal ($\text{PEEP}$) | Esfuerzo del paciente | `PEEP`, `FiO₂`, `Insp. Pause`, `Exp. Pause` |

### 2.2 Matriz completa de parámetros del ventilador (rangos, unidades y pasos)
| Parámetro UI | Campo JSON | Unidad | Defecto | Mín | Máx | Paso | Modos | Opciones / Comportamiento |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Volume ($V_T$)** | `volume` | mL | `500` | `60` | `2000` | `10` | VCV | Volumen corriente objetivo (protección: 6–8 mL/kg IBW; SDRA: 4–6 mL/kg IBW) |
| **RR ($f$)** | `frequency` | rpm | `14` | `4` | `80` | `1` | VCV, PCV | Frecuencia respiratoria mandatoria ($T_{\text{tot}} = 60 / f$) |
| **Flow ($\dot{V}$)** | `flow` | L/min | `30` | `1` | `120` | `1` | VCV | Flujo pico inspiratorio (determina $T_i$ activo y $P_{\text{res}} = R_{\text{aw}} \cdot \dot{V}$) |
| **Flow wave** | `pattern` | — | `CONSTANT` | — | — | — | VCV | `Constant` (cuadrada), `Ramp to 50% of Peak` (desacelerante al 50%), `Ramp to 0%` (desacelerante lineal a 0) |
| **$\Delta P$** | `pressure` | $\text{cmH}_2\text{O}$ | `10` | `4` | `120` | `1` | PCV | Presión inspiratoria aplicada **por encima de PEEP** ($P_{\text{pico}} = \text{PEEP} + \Delta P$) |
| **Insp. Time ($T_i$)** | `inspiratoryTime` | s | `1.0` | `0.3` | `3.0` | `0.1` | PCV | Duración de la fase de presurización inspiratoria |
| **Rise Time** | `riseTime` | s | `0.10` | `0.01` | `0.50` | `0.01` | PCV, PSV | Tiempo de rampa hasta alcanzar la presión objetivo (más corto = flujo inicial más rápido) |
| **PS** | `supportPressure` | $\text{cmH}_2\text{O}$ | `10` | `4` | `50` | `1` | PSV | Presión de soporte sobre PEEP en cada esfuerzo disparado por el paciente |
| **Cycling-off ($E_{\text{sens}}$)** | `endOfCycle` | % | `25` | `3` | `80` | `1` | PSV | Porcentaje del flujo pico inspiratorio al cual el ventilador cicla a espiración |
| **PEEP** | `peep` | $\text{cmH}_2\text{O}$ | `5` | `0` | `50` | `1` | Todos | Presión positiva al final de la espiración (reclutamiento y prevención de colapso alveolar) |
| **$\text{FiO}_2$** | `fio2` | % | `21` | `21` | `100` | `1` | Todos | Fracción inspirada de oxígeno |
| **Insp. Pause** | `inspiratoryPause` | s | `0.0` | `0.0` | `2.0` | `0.1` | Todos | Pausa teleinspiratoria a flujo cero; permite leer $P_{\text{meseta}}$ y $\Delta P$ real |
| **Exp. Pause** | `expiratoryPause` | s | `0` | `0` | `6` | `1` | Todos | Maniobra de oclusión teleespiratoria de un solo ciclo; mide $\text{PEEP}_{\text{tot}}$ y Auto-PEEP |
| **Sensitivity (Flow)** | `syncTrigger` (`FLOW`) | L/min | `2` | `1` | `10` | `1` | VCV, PCV, PSV | Umbral de disparo por flujo inspiratorio del paciente |
| **Sensitivity (Pressure)** | `syncTrigger` (`PRESSURE`) | $\text{cmH}_2\text{O}$ | `-2.0` | `-10.0` | `-0.5` | `0.5` | VCV, PCV, PSV | Umbral de caída de presión bajo PEEP para disparo por presión |

> [!TIP]
> **Efecto de la onda de flujo en VCV**: para un mismo $V_T$ y mismo flujo pico $\dot{V}_{\text{peak}}$:
> - **Constante (cuadrada)**: $T_{i,\text{flujo}} = V_T / \dot{V}_{\text{peak}}$ (más corto, mayor $P_{\text{pico}}$ al final de la inspiración porque coinciden el pico elástico y el pico resistivo).
> - **Rampa al 50%**: flujo medio $= 0.75\,\dot{V}_{\text{peak}} \Rightarrow T_{i,\text{flujo}} = \frac{V_T}{0.75\,\dot{V}_{\text{peak}}}$ (aumenta $T_i$ en +33%, reduce $P_{\text{pico}}$ final).
> - **Rampa al 0%**: flujo medio $= 0.50\,\dot{V}_{\text{peak}} \Rightarrow T_{i,\text{flujo}} = \frac{2\,V_T}{\dot{V}_{\text{peak}}}$ (duplica $T_i$, máxima reducción de $P_{\text{pico}}$ y mejor distribución alveolar, pero acorta $T_e$ aumentando riesgo de Auto-PEEP si la FR es alta).

---

## 3. Catálogo Exhaustivo del Paciente, Escenarios Clínicos y Asincronías

### 3.1 Parámetros fisiológicos y demográficos del paciente
| Parámetro | Campo JSON | Unidad | Defecto | Mín | Máx | Paso | Significado fisiológico |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Sexo** | `gender` | — | `MALE` | — | — | — | `Male` / `Female` (define fórmula de peso corporal predicho IBW) |
| **Edad** | `age` | años | `30` | `14` | `120` | `1` | Aumenta gradiente A–a fisiológico basal con el envejecimiento |
| **Talla** | `height` | m | `1.80` | `0.50` | `2.50` | `0.01` | Determina IBW y el volumen corriente seguro ($V_T / \text{IBW}$) |
| **Peso real** | `weight` | kg | `80` | `30` | `200` | `1` | Determina IMC y producción metabólica basal de $\text{CO}_2$ ($\dot{V}\text{CO}_2$) |
| **Temperatura** | `temperature` | °C (°F) | `36.5` (`97.7`) | `30.0` (`86.0`) | `42.0` (`107.6`) | `0.1` | Modifica $\dot{V}\text{CO}_2$ (~+7% por °C), $P_{\text{H}_2\text{O}}$ y afinidad $\text{O}_2$-Hb |
| **$R_{\text{aw}}$ ($R_{\text{va}}$)** | `airwayResistance` | $\text{cmH}_2\text{O}\cdot\text{s/L}$ | `8` | `2` | `50` | `1` | Resistencia de vía aérea + tubo endotraqueal (normal intubado: 6–10; EPOC/Asma: 20–35) |
| **$C_{\text{st}}$** | `lungCompliance` | $\text{mL/cmH}_2\text{O}$ | `60` | `5` | `200` | `1` | Distensibilidad estática del sistema respiratorio (SDRA: 15–35; EPOC enfisematoso: 80–120) |
| **$V_{DA}/V_T$** | `deadSpaceVentilation` | razón | `0.06` | `0.02` | `0.26` | `0.01` | Fracción de espacio muerto anatómico (vías aéreas de conducción) |
| **$V_D/V_T$** | `deadSpace` | razón | `0.26` | `0.20` | `0.80` | `0.01` | Espacio muerto fisiológico total (anatómico + alveolar); reduce $\dot{V}_A = \dot{V}_E(1 - V_D/V_T)$ |
| **Shunt ($Q_s/Q_t$)** | `basalShunt` | % | `3` | `1` | `80` | `1` | Cortocircuito intrapulmonar derecha–izquierda (causa hipoxemia refractaria a $\text{FiO}_2$) |
| **$P_{\text{mus}}$** | `intensity` | $\text{cmH}_2\text{O}$ | `0` | `0` | `50` | `1` | Presión inspiratoria pico generada por los músculos respiratorios (diafragma) |
| **FR neural** | `frequency` | rpm | `0` | `0` | `80` | `1` | Frecuencia del centro respiratorio del paciente |
| **Duración esfuerzo** | `duration` | s | `0.0` | `0.0` | `6.0` | `0.1` | Duración del tiempo inspiratorio neural ($T_{\text{mus}}$) |
| **Cisatracurio (`Xpharma`)** | — | mg | `0` | `0` | `30` | `1` | Bloqueador neuromuscular: abole $P_{\text{mus}}$ temporalmente para resolver asincronías severas |

### 3.2 Factores moduladores (menús desplegables de xLung)
| Factor | Opciones exactas en xLung | Efecto fisiológico modelado |
| :--- | :--- | :--- |
| **Trastornos metabólicos** (`metabolicStatus`) | `No metabolic disorders` ($\text{BE}=0$), `Mild/Moderate/Severe acidosis` ($\text{BE} = -5, -10, -16\text{ mEq/L}$), `Mild/Moderate/Severe alkalosis` ($\text{BE} = +5, +10, +16\text{ mEq/L}$) | Desplaza la curva amortiguadora de $\text{HCO}_3^-$ y el pH arterial sobre el nomograma de Davenport |
| **Altitud** (`altitude`) | `Dead Sea (-394 m)` ($796\text{ mmHg}$), `Sea Level (0 m)` ($760$), `São Paulo (760 m)` ($695$), `Denver (1,600 m)` ($628$), `Airplane (2,500 m)` ($560$), `La Paz (3,640 m)` ($488$) | Reduce $P_B$ en la ecuación del gas alveolar $P_A\text{O}_2 = F_i\text{O}_2(P_B - P_{\text{H}_2\text{O}}) - P_a\text{CO}_2/R_Q$ |
| **Respuesta a PEEP** (`peepTarget`) | `OFF`, `Shunt`, `Compliance`, `Both` | Simula reclutabilidad alveolar: al titular PEEP hacia un nivel óptimo reduce $Q_s/Q_t$ y/o aumenta $C_{\text{st}}$, pero PEEP excesivo causa sobredistensión (cae $C_{\text{st}}$ y sube $V_D/V_T$) |
| **Posición** (`position.name`) | `Supine` (`SUPINE`), `Prone` (`PRONE`) | En pulmones con shunt elevado (SDRA/COVID), el decúbito prono homogeneiza $V/Q$, reduce shunt efectivo (~25–35% relativo) y mejora ligeramente la distensibilidad |

### 3.3 Los 11 perfiles clínicos predefinidos (+ `Custom`)
| # | Perfil clínico | Sexo | Edad | Talla (m) | Peso (kg) | IBW (kg) | $R_{\text{aw}}$ | $C_{\text{st}}$ | $\tau = R\cdot C$ (s) | $V_{DA}/V_T$ | $V_D/V_T$ | Shunt (%) | $P_{\text{mus}}$ | FR neural | $T_{\text{mus}}$ (s) |
| :-: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | **Normal intubado sin esfuerzo** | M | 30 | 1.80 | 80 | 75.1 | 8 | 60 | 0.48 | 0.06 | 0.26 | 3 | 0 | 0 | 0.0 |
| 2 | **Normal intubado con esfuerzo** | M | 30 | 1.80 | 80 | 75.1 | 8 | 60 | 0.48 | 0.05 | 0.26 | 3 | 6 | 15 | 0.5 |
| 3 | **Normal intubado esfuerzo bajo** | M | 30 | 1.80 | 80 | 75.1 | 8 | 60 | 0.48 | 0.05 | 0.26 | 3 | 2 | 18 | 0.5 |
| 4 | **Normal intubado esfuerzo intenso** | M | 30 | 1.80 | 80 | 75.1 | 8 | 60 | 0.48 | 0.05 | 0.26 | 3 | 16 | 18 | 0.7 |
| 5 | **EPOC (COPD)** | M | 65 | 1.65 | 70 | 61.5 | 25 | 100 | **2.50** | 0.09 | 0.45 | 7 | 0 | 0 | 0.0 |
| 6 | **Asma (Crisis asmática)** | F | 35 | 1.65 | 70 | 57.0 | 30 | 40 | **1.20** | 0.08 | 0.40 | 20 | 0 | 0 | 0.0 |
| 7 | **SDRA Leve (Mild ARDS)** | F | 55 | 1.65 | 70 | 57.0 | 15 | 30 | 0.45 | 0.06 | 0.30 | 15 | 0 | 0 | 0.0 |
| 8 | **SDRA Moderado (Moderate ARDS)** | F | 55 | 1.65 | 70 | 57.0 | 15 | 25 | 0.38 | 0.07 | 0.35 | 25 | 0 | 0 | 0.0 |
| 9 | **SDRA Severo (Severe ARDS)** | F | 55 | 1.65 | 70 | 57.0 | 15 | 20 | 0.30 | 0.08 | 0.40 | 40 | 0 | 0 | 0.0 |
| 10 | **COVID Estado Inicial (Fenotipo L)** | M | 60 | 1.70 | 75 | 66.0 | 10 | 50 | 0.50 | 0.07 | 0.35 | 20 | 0 | 0 | 0.0 |
| 11 | **COVID SDRA (Fenotipo H)** | M | 60 | 1.70 | 75 | 66.0 | 15 | 25 | 0.38 | 0.08 | 0.40 | 35 | 0 | 0 | 0.0 |

### 3.4 Banco de 5 Asincronías Paciente–Ventilador
| # | Escenario de asincronía | Modo típico | Mecanismo fisiopatológico | Signo característico en las curvas | Corrección clínica principal |
| :-: | :--- | :---: | :--- | :--- | :--- |
| 1 | **Esfuerzos inefectivos simples** | VCV / PSV | $P_{\text{mus}}$ insuficiente para vencer $\text{Auto-PEEP} + \text{Sensibilidad}$ | Caída negativa en $P_{\text{aw}}$ y deflexión positiva en flujo espiratorio sin disparo del ciclo | Reducir Auto-PEEP (bajar FR, subir flujo), titular PEEP externa (~75–85% de Auto-PEEP), afinar sensibilidad |
| 2 | **Hambre de flujo (Flow Starvation)** | VCV | Demanda inspiratoria del paciente ($P_{\text{mus}}$ alta) excede el flujo fijo programado | Concavidad ("mordida" / *scooping*) hacia abajo en la curva $P_{\text{aw}}(t)$ durante la inspiración | Aumentar flujo inspiratorio en VCV o cambiar a modo controlado por presión (PCV / PSV) |
| 3 | **Doble disparo (Double Triggering)** | VCV | Tiempo inspiratorio del ventilador ($T_{i,\text{vent}}$) es menor que $T_{\text{mus}}$ del paciente; el esfuerzo remanente dispara un segundo ciclo inmediato (*breath stacking*) | Dos ciclos consecutivos sin espiración completa entre ellos; volumen acumulado casi doble ($2\times V_T$) y $P_{\text{pico}}$ elevada | Prolongar $T_i$ (bajar flujo o usar onda desacelerante/pausa), aumentar $V_T$ si seguro, o ajustar sedación/analgesia |
| 4 | **Ciclado tardío + esfuerzos inefectivos (EPOC)** | PSV | Constante de tiempo larga ($\tau = 2.5\text{ s}$) hace que el flujo decaiga muy lento; el ciclado al 25% ocurre después de terminar $T_{\text{mus}}$, causando hiperinsuflación y Auto-PEEP | Pico teleinspiratorio en $P_{\text{aw}}$ por relajación/espiración activa + flujo espiratorio no llega a 0 + esfuerzos fallidos | **Aumentar `Cycling-off`** (p. ej. de 25% a 40–55%), bajar PS si excesiva, aplicar PEEP externa moderada |
| 5 | **Ciclado precoz / prematuro** | PCV | $T_i$ programado en PCV es demasiado corto frente a $T_{\text{mus}}$ | Muesca positiva o desaceleración brusca en el flujo espiratorio temprano y caída en $P_{\text{aw}}$ justo al ciclar (riesgo de doble disparo) | Prolongar `Insp. Time` en PCV o cambiar a PSV con `Cycling-off` más bajo (15–20%) |

---

## 4. Matriz Combinatoria de Interacciones (Causa $\rightarrow$ Efecto)

| Variable modificada | Efecto en Presiones ($P_{\text{pico}}, P_{\text{plat}}, \Delta P$) | Efecto en Volúmenes y Tiempos ($V_T, \dot{V}_E, I:E, \text{Auto-PEEP}$) | Efecto en Gasometría ($P_a\text{CO}_2, \text{pH}, P_a\text{O}_2$) | Riesgo / Precaución clínica |
| :--- | :--- | :--- | :--- | :--- |
| **$\uparrow V_T$ (VCV)** | $\uparrow P_{\text{plat}}$, $\uparrow P_{\text{pico}}$, $\uparrow \Delta P$ | $\uparrow \dot{V}_E$, $\uparrow T_i$, $\downarrow T_e$, $\uparrow$ riesgo Auto-PEEP | $\downarrow P_a\text{CO}_2$, $\uparrow \text{pH}$ | Volutrauma / barotrauma si $V_T > 8\text{ mL/kg}$ o $\Delta P > 15\text{ cmH}_2\text{O}$ |
| **$\uparrow \text{FR}$ (VCV/PCV)** | Sin cambio directo en $P_{\text{plat}}$ salvo si genera Auto-PEEP (entonces $\uparrow P_{\text{plat}}, P_{\text{pico}}$) | $\uparrow \dot{V}_E$, $\downarrow T_{\text{tot}}$, $\downarrow T_e$ $\Rightarrow$ **$\uparrow\uparrow$ Auto-PEEP** si $T_e < 3\tau$ | $\downarrow P_a\text{CO}_2$, $\uparrow \text{pH}$ (salvo en PCV si Auto-PEEP reduce $V_T$) | Hiperinsuflación dinámica en EPOC/Asma |
| **$\uparrow \text{Flujo}$ (VCV)** | $\uparrow P_{\text{pico}}$ (por $R_{\text{aw}}\cdot\dot{V}$), $P_{\text{plat}}$ sin cambios | $\downarrow T_i$, $\uparrow T_e$ $\Rightarrow$ **$\downarrow$ Auto-PEEP**, alivia hambre de flujo | Mínimo cambio directo; puede reducir $\text{Auto-PEEP}$ | Presión pico alta si $R_{\text{aw}}$ es elevada; $T_i$ muy corto puede causar doble disparo |
| **Onda desacelerante (VCV)** | $\downarrow P_{\text{pico}}$ teleinspiratoria, $P_{\text{plat}}$ igual | $\uparrow T_i$ (+33% a +100%), $\downarrow T_e$, $\uparrow P_{\text{media}}$ | Ligera mejora de distribución $V/Q$ | Vigilar $I:E$ y Auto-PEEP en pacientes obstructivos |
| **$\uparrow \Delta P$ (PCV) o $\uparrow \text{PS}$ (PSV)** | $\uparrow P_{\text{pico}} = \text{PEEP} + \Delta P$ | $\uparrow V_T$ (proporcional a $C_{\text{st}}$), $\uparrow \dot{V}_E$ | $\downarrow P_a\text{CO}_2$, $\uparrow \text{pH}$ | En PSV, PS excesiva causa apnea central, ciclado tardío y atrofia diafragmática |
| **$\uparrow T_i$ (PCV)** | $P_{\text{pico}}$ constante; $\uparrow P_{\text{media}}$ | $\uparrow V_T$ (hasta equilibrarse a $\sim 3\text{–}4\tau$), $\downarrow T_e$ | $\downarrow P_a\text{CO}_2$, $\uparrow P_a\text{O}_2$ (si recluta) | Relación $I:E$ invertida y Auto-PEEP si $T_e$ queda corto |
| **$\uparrow \text{PEEP}$** | $\uparrow P_{\text{pico}}$ y $\uparrow P_{\text{plat}}$ (~1:1 si no recluta; menos si mejora $C_{\text{st}}$) | $\uparrow$ CRF; si recluta $\downarrow \Delta P$; si sobredistiende $\uparrow \Delta P$ y $\uparrow V_D/V_T$ | **$\uparrow P_a\text{O}_2$** si pulmón reclutable (reduce shunt) | Hipotensión (compromiso retorno venoso) y sobredistensión si PEEP excesivo |
| **$\uparrow \text{FiO}_2$** | Ninguno | Ninguno | $\uparrow P_A\text{O}_2 \Rightarrow \uparrow P_a\text{O}_2$ (efecto limitado si Shunt $> 30\%$) | Toxicidad por $\text{O}_2$ / atelectasia de reabsorción si $\text{FiO}_2 > 60\%$ sostenida |
| **$\uparrow R_{\text{aw}}$ (Paciente)** | En VCV: $\uparrow\uparrow P_{\text{pico}}$, $P_{\text{plat}}$ igual ($\uparrow P_{\text{pico}}-P_{\text{plat}}$). En PCV: $P_{\text{pico}}$ igual | $\uparrow \tau = R\cdot C$ $\Rightarrow$ vaciado lento, **$\uparrow$ Auto-PEEP**; en PCV/PSV **$\downarrow V_T$** | $\uparrow P_a\text{CO}_2$ si cae $V_T$ en PCV/PSV | Broncoespasmo, secreciones o acodamiento del TET |
| **$\downarrow C_{\text{st}}$ (Paciente)** | En VCV: $\uparrow P_{\text{plat}}$, $\uparrow P_{\text{pico}}$, **$\uparrow \Delta P$** ($P_{\text{pico}}-P_{\text{plat}}$ igual) | $\downarrow \tau$; en PCV/PSV **$\downarrow\downarrow V_T$** y $\downarrow \dot{V}_E$ | $\uparrow P_a\text{CO}_2$ en PCV/PSV; en VCV riesgo de lesión pulmonar | SDRA, edema pulmonar, neumotórax, ocupación pleural |

---

## 5. Modelo Matemático y Fisiológico Exacto

### 5.1 Ecuación de movimiento del sistema respiratorio (modelo unicompartimental $RC$)
En cada instante $t$ del ciclo respiratorio (integrado numéricamente con paso $\Delta t = 5\text{ ms}$):

$$P_{\text{aw}}(t) + P_{\text{mus}}(t) = R_{\text{aw}} \cdot \dot{V}(t) + \frac{V(t)}{C_{\text{eff}}} + \text{PEEP}_{\text{tot}}$$

donde:
* $P_{\text{aw}}(t)$: presión en la abertura de la vía aérea ($\text{cmH}_2\text{O}$).
* $P_{\text{mus}}(t) \ge 0$: presión inspiratoria generada por la musculatura respiratoria (perfil sinusoidal suave / semisenoidal de amplitud $P_{\text{mus}}$ y duración $T_{\text{mus}}$, modulada por Cisatracurio).
* $P_{\text{alv}}(t) = \text{PEEP} + \frac{V_{\text{abs}}(t)}{C_{\text{eff}}} - P_{\text{mus}}(t)$: presión alveolar instantánea.
* $\tau = R_{\text{aw}} \cdot C_{\text{eff}}$: constante de tiempo respiratoria en segundos (con $C_{\text{eff}}$ en $\text{L/cmH}_2\text{O}$).

### 5.2 Integración por modo ventilatorio
1. **VCV (flujo controlado)**:
   * Onda constante: $\dot{V}(t) = \dot{V}_{\text{peak}}$ durante $T_{i,\text{flujo}} = V_T / \dot{V}_{\text{peak}}$.
   * Onda rampa 50%: $\dot{V}(t) = \dot{V}_{\text{peak}}\left(1 - 0.5\frac{t}{T_{i,\text{flujo}}}\right)$ durante $T_{i,\text{flujo}} = \frac{V_T}{0.75\,\dot{V}_{\text{peak}}}$.
   * Onda rampa 0%: $\dot{V}(t) = \dot{V}_{\text{peak}}\left(1 - \frac{t}{T_{i,\text{flujo}}}\right)$ durante $T_{i,\text{flujo}} = \frac{2\,V_T}{\dot{V}_{\text{peak}}}$.
   * Durante la pausa inspiratoria ($T_{\text{pause}}$): $\dot{V}(t) = 0 \Rightarrow P_{\text{aw}}(t) = P_{\text{alv}}(t) = P_{\text{meseta}}$.
2. **PCV y PSV (presión controlada)**:
   * Presión objetivo: $P_{\text{target}} = \text{PEEP} + \Delta P$ (PCV) o $\text{PEEP} + \text{PS}$ (PSV).
   * Rampa inicial ($t < T_{\text{rise}}$): $P_{\text{aw}}(t) = \text{PEEP} + (P_{\text{target}} - \text{PEEP})\frac{t}{T_{\text{rise}}}$.
   * Flujo resultante: $\dot{V}(t) = \frac{P_{\text{aw}}(t) + P_{\text{mus}}(t) - P_{\text{el}}(t)}{R_{\text{aw}}}$.
   * Ciclado en **PCV**: al alcanzar $t = T_i$. Ciclado en **PSV**: cuando $\dot{V}(t) \le \frac{\text{Cycling-off}}{100} \cdot \dot{V}_{\text{peak}}$ (tras un tiempo refractario mínimo de $0.12\text{ s}$).
3. **Espiración pasiva y Auto-PEEP**:
   * Con válvula espiratoria abierta ($P_{\text{aw}} = \text{PEEP}$): $\dot{V}(t) = \frac{\text{PEEP} + P_{\text{mus}}(t) - P_{\text{el}}(t)}{R_{\text{aw}}}$.
   * En estado estacionario sin esfuerzo, la hiperinsuflación dinámica produce:
     $$\text{Auto-PEEP} = \frac{V_T / C_{\text{st}}}{e^{T_e / \tau} - 1}, \qquad \text{PEEP}_{\text{tot}} = \text{PEEP}_{\text{set}} + \text{Auto-PEEP}$$

### 5.3 Antropometría, mecánica avanzada y trabajo respiratorio
* **Peso Corporal Predicho (IBW, fórmula Devine/ARDSNet)**:
  $$\text{IBW}_{\text{H}} = 50 + 0.91\,(H_{\text{cm}} - 152.4), \qquad \text{IBW}_{\text{M}} = 45.5 + 0.91\,(H_{\text{cm}} - 152.4)$$
* **Driving Pressure (Presión de distensión, Amato)**: $\Delta P_{\text{driving}} = P_{\text{meseta}} - \text{PEEP}_{\text{tot}}$ (objetivo seguro $< 15\text{ cmH}_2\text{O}$).
* **Poder Mecánico (Gattinoni, J/min)**:
  $$\text{MP} = 0.098 \cdot f \cdot V_T \cdot \left(P_{\text{pico}} - \frac{1}{2}\Delta P_{\text{driving}}\right)$$
  (zona segura $< 12\text{–}17\text{ J/min}$).
* **Índices de esfuerzo y destete**:
  * $P_{0.1}$ ($\text{cmH}_2\text{O}$): caída de presión en los primeros $100\text{ ms}$ del esfuerzo inspiratorio (normal: $1.5\text{–}3.5\text{ cmH}_2\text{O}$; $> 4$ sugiere impulso excesivo).
  * **WOB** ($\text{J/L}$): $\frac{0.098}{V_T}\int_{\text{insp}} P_{\text{mus}}(t)\,\dot{V}(t)\,dt$.
  * **PTP** ($\text{cmH}_2\text{O}\cdot\text{s/min}$): $f \cdot \int_{\text{insp}} P_{\text{mus}}(t)\,dt$.
  * **RSBI ($f/V_T$)** ($\text{rpm/L}$): índice de Tobin (predice éxito de destete si $< 105\text{ rpm/L}$).

### 5.4 Intercambio gaseoso, equilibrio ácido-base y oxigenación
1. **Ventilación alveolar y $P_a\text{CO}_2$**:
   $$\dot{V}_A = \dot{V}_E \cdot \left(1 - \frac{V_D}{V_T}\right), \qquad P_a\text{CO}_2 = \frac{0.863 \cdot \dot{V}\text{CO}_2}{\dot{V}_A}$$
   con $\dot{V}\text{CO}_2 \approx 225 \left(\frac{W}{75}\right)^{0.35} \cdot 1.07^{(T - 36.5)}\text{ mL/min}$ y gradiente capnográfico $P_{(a-et)}\text{CO}_2 \approx P_a\text{CO}_2 \cdot 0.255\,(V_D/V_T - V_{DA}/V_T)$.
2. **Equilibrio ácido-base (Henderson–Hasselbalch + línea amortiguadora *in vivo* de Davenport)**:
   $$\text{pH} = 6.1 + \log_{10}\!\left(\frac{[\text{HCO}_3^-]}{0.0301 \cdot P_a\text{CO}_2}\right), \qquad [\text{HCO}_3^-] = 24.0 + \text{BE} - \beta_{\text{in vivo}}\,(\text{pH} - 7.40)$$
   con $\beta_{\text{in vivo}} \approx 14\text{ mEq/L/pH}$ (reproduce con exactitud la compensación química aguda de la sangre y el espacio intersticial).
3. **Presión barométrica por altitud y Ecuación del Gas Alveolar**:
   $$P_B(h) = 760\,(1 - 2.25577\times 10^{-5}\,h)^{5.25588}, \qquad P_A\text{O}_2 = F_i\text{O}_2\,(P_B - P_{\text{H}_2\text{O}}) - \frac{P_a\text{CO}_2}{R_Q}$$
4. **Curva de disociación $\text{O}_2$-Hb (Severinghaus con efecto Bohr y temperatura)**:
   $$P_{\text{std}} = P\text{O}_2 \cdot 10^{0.024(37 - T) + 0.48(\text{pH} - 7.40) + 0.06\log_{10}(40 / P_a\text{CO}_2)}, \qquad S\text{O}_2 = \frac{1}{\frac{23400}{P_{\text{std}}^3 + 150\,P_{\text{std}}} + 1}$$
5. **Ecuación de Shunt de Berggren ($Q_s/Q_t$)**:
   $$C_{c'}\text{O}_2 = 1.34\,\text{Hb}\,S_{c'}\text{O}_2 + 0.0031\,P_{c'}\text{O}_2, \qquad C_a\text{O}_2 = C_{c'}\text{O}_2 - \frac{Q_s/Q_t}{1 - Q_s/Q_t}\,C_{(a-\bar{v})}\text{O}_2$$
   invirtiendo $C_a\text{O}_2 = 1.34\,\text{Hb}\,S_a\text{O}_2(P_a\text{O}_2) + 0.0031\,P_a\text{O}_2$ para obtener $P_a\text{O}_2$, $S_a\text{O}_2$, $\text{SpO}_2$ y la relación $P_a\text{O}_2/F_i\text{O}_2$ (criterios de Berlín para SDRA: Leve 200–300, Moderado 100–200, Severo $< 100\text{ mmHg}$).

---

## 6. Monitorización, Zonas de Seguridad y Sistema de 8 Alarmas

### 6.1 Paneles de monitorización
* **Signos vitales**: $\text{SpO}_2$ (%), FC (lpm, reactiva a hipoxemia/hipercapnia/trabajo), $\text{EtCO}_2$ (mmHg), FR (rpm).
* **Gasometría arterial (ABG)**: pH, $P_a\text{CO}_2$, $\text{HCO}_3^-$, BE, $P_a\text{O}_2$, $S_a\text{O}_2$, $P_a\text{O}_2/F_i\text{O}_2$, $P_{(a-et)}\text{CO}_2$.
* **Ventilometría y sincronía**: $V_{Ti}$, $V_{Te}$, $V_T/\text{IBW}$ (mL/kg), $f$, $\dot{V}_E$, $T_i$, $T_e$, $T_{\text{tot}}$, $I:E$, $\tau$.
* **Mecánica y trabajo**: $P_{\text{pico}}$, $P_{\text{meseta}}$, $P_{\text{media}}$, $\Delta P$ (Driving P), $\text{PEEP}_{\text{tot}}$, Auto-PEEP, Poder Mecánico, $P_{0.1}$, WOB, PTP, RSBI ($f/V_T$).
* **Zonas de seguridad en curva de volumen**:
  * **Estándar**: $6\text{–}8\text{ mL/kg IBW}$.
  * **SDRA protectora**: $4\text{–}6\text{ mL/kg IBW}$ (con $P_{\text{meseta}} \le 30\text{ cmH}_2\text{O}$ y $\Delta P < 15\text{ cmH}_2\text{O}$).

### 6.2 Las 8 alarmas configurables de xLung
| Alarma | Categoría | Rango por defecto | Límites configurables | Significado clínico |
| :--- | :---: | :---: | :---: | :--- |
| **Volumen (`Vol`)** | Ventilador | `200 – 900 mL` | 50 – 2000 mL | Hipoventilación / fuga vs. sobredistensión / doble disparo |
| **Presión (`Pva`)** | Ventilador | `2 – 40 cmH₂O` | 0 – 100 cmH₂O | Desconexión vs. obstrucción, broncoespasmo o barotrauma |
| **Frecuencia (`f`)** | Ventilador | `4 – 35 rpm` | 2 – 80 rpm | Bradipnea / apnea vs. taquipnea / autodisparo |
| **Apnea** | Ventilador | `6 – 30 s` | 5 – 60 s | Ausencia de esfuerzo en modos espontáneos (PSV / CPAP) |
| **$\text{SpO}_2$** | Monitor | `90 – 100 %` | Mín 20–95 / Máx 80–100 | Hipoxemia (activar oxígeno / titular PEEP / revisar shunt) |
| **FC (`HR`)** | Monitor | `50 – 100 lpm` | Mín 20–80 / Máx 60–200 | Bradicardia vs. taquicardia por hipoxemia, dolor o WOB alto |
| **$\text{EtCO}_2$** | Capnografía | `20 – 50 mmHg` | Mín 0–95 / Máx 30–100 | Hiperventilación / caída gasto cardíaco vs. hipoventilación |
| **FR monitor (`RR`)** | Monitor | `10 – 30 rpm` | Mín 10–95 / Máx 20–100 | Alteración de la frecuencia respiratoria monitorizada |

---

## 7. Validación Empírica: xLung Live vs. Nuestro Modelo Matemático

Se ejecutaron 4 pruebas en estado estacionario en el simulador en vivo `trainer.xlung.net/xlung/demo?lang=en` y se compararon con nuestras ecuaciones:

| Caso clínico y programación | Métrica | Valor en xLung Live | Predicción de nuestro modelo | Concordancia |
| :--- | :--- | :---: | :---: | :---: |
| **1. VCV Normal** (`Vt 500, FR 14, Flujo 30, PEEP 5, FiO₂ 21%, Pausa 0.5s`) | $P_{\text{pico}}$ / $P_{\text{plat}}$ / $\Delta P$ / $\text{PEEP}_{\text{tot}}$ | `17.4 / 13.4 / 8.4 / 5.0` | `17.3 / 13.3 / 8.3 / 5.0` | Exacta ($\pm 0.1\text{ cmH}_2\text{O}$) |
| *(Normal sin esfuerzo: $R_{\text{aw}} 8, C_{\text{st}} 60$, Shunt 3%)* | pH / $P_a\text{CO}_2$ / $P_a\text{O}_2$ / $S_a\text{O}_2$ / $\text{EtCO}_2$ | `7.40 / 38 / 86 / 97% / 36` | `7.41 / 38.3 / 84 / 97% / 36` | Exacta |
| **2. VCV EPOC con Auto-PEEP** (`Vt 500, FR 20, Flujo 30, PEEP 5, FiO₂ 30%, Pausa 0.5s`) | $P_{\text{pico}}$ / $P_{\text{plat}}$ / $\text{PEEP}_{\text{tot}}$ (Auto-PEEP) | `27.4 / 14.9 / 10.5 (5.5)` | `27.5 / 15.0 / 10.0–11.1` | Exacta (reproduce atrapamiento $\tau=2.5\text{ s}$) |
| *(EPOC: $R_{\text{aw}} 25, C_{\text{st}} 100, V_D/V_T 0.45$, Shunt 7%)* | pH / $P_a\text{CO}_2$ / $\text{EtCO}_2$ / $P_{(a-et)}\text{CO}_2$ | `7.32 / 49 / 45 / 4.4` | `7.33 / 48 / 44 / 4.3` | Muy alta |
| **3. PCV SDRA Severo** ($\Delta P$ `16, FR 20, Ti 0.9s, Rise 0.10s, PEEP 12, FiO₂ 60%`) | $P_{\text{pico}}$ / $P_{\text{plat}}$ / $V_T$ | `28.0 / 27.0 / 275 mL` | `28.0 / 27.2 / 290 mL` | Exacta en presiones y patrón restrictivo |
| *(SDRA Severo: $R_{\text{aw}} 15, C_{\text{st}} 20$, Shunt 40%)* | pH / $P_a\text{CO}_2$ / $P_a\text{O}_2$ / $S_a\text{O}_2$ / P/F | `7.30 / 52 / 45 / 76% / 74` | `7.31 / 51.8 / 46 / 79% / 77` | Exacta (reproduce hipoxemia refractaria) |
| **4. PSV Normal con esfuerzo** (`PS 10, Rise 0.10s, Cycl 25%, PEEP 5, FiO₂ 21%`) | $P_{\text{pico}}$ / $V_T$ / $\dot{V}_E$ | `15.0 / 579 mL / 8.25 L/min` | `15.0 / 570 mL / 8.5 L/min` | Exacta |
| *(Normal con esfuerzo: $P_{\text{mus}} 6$, FR 15, Dur 0.5s)* | pH / $P_a\text{CO}_2$ / $P_a\text{O}_2$ / $S_a\text{O}_2$ / $\text{EtCO}_2$ | `7.46 / 32 / 89 / 97% / 31` | `7.45 / 32.5 / 87 / 97% / 31` | Exacta |


## 2.3 RTMaven Mechanical Ventilator Simulator (sim.rtmaven.com)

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


## 2.4 Society of Mechanical Ventilation — SMV Vento y Ben Fabry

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


## 2.5 ICU 360 Ventilator OS (icu360.in)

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


## 2.6 Vanderbilt CANVENT / SAVE-ME (math.vanderbilt.edu)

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


## 2.7 VentEducation / VentSim (venteducation.com)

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


## 2.8 TracingsMD — Motor Pulse (tracingsmd.com)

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


## 2.9 Open Vent Sim v3.12 MIT (github.com/fedebarra/open-vent-sim)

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


## 2.10 Dataset Empírico Completo: 51 Corridas Entrada → Salida


### Tabla Completa de 51 Experimentos Empíricos (data/experimentos_respuestas.csv)

| simulator | experiment_id | scenario_or_change | mode | vt_set_or_obs_ml | rr_bpm | peep_set | ppeak_cmh2o | pplat_cmh2o | autopeep_cmh2o | ve_lmin | ph | paco2_mmhg | pao2_mmhg | spo2_pct | key_physiological_finding |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| xLung | XL-1 | Normal passive baseline | VCV | 500 | 14 | 5 | 17.4 | 13.4 | 0.0 | 7.00 | 7.40 | 38 | 86 | 97 | Exact RC balance: Pres=4.0 dP=8.4 |
| xLung | XL-2 | COPD with Auto-PEEP | VCV | 500 | 20 | 5 | 27.4 | 14.9 | 5.5 | 7.50 | 7.32 | 49 | 80 | 95 | Tau=2.5s > Te=1.5s produces dynamic hyperinflation |
| xLung | XL-3 | Severe ARDS PCV | PCV | 275 | 20 | 12 | 28.0 | 27.0 | 0.0 | 6.10 | 7.30 | 52 | 45 | 76 | 40% shunt causes refractory hypoxemia P/F=74 |
| xLung | XL-4 | Normal with effort PSV | PSV | 579 | 15 | 5 | 15.0 |  | 0.0 | 8.25 | 7.46 | 32 | 89 | 97 | Patient-triggered flow-cycled mild hyperventilation |
| RTMaven | RM-0 | Normal VC baseline | VC | 500 | 24 | 5 | 25.0 | 15.5 | 0.0 | 12.0 |  |  |  |  | C=50 R=10 Rimp=4 I:E 1:3.4 |
| RTMaven | RM-1 | Increase VT 500->700 | VC | 690 | 24 | 5 | 30.0 | 21.0 | 0.0 | 16.4 |  |  |  |  | Higher elastic load shifts Pplat +5.5 |
| RTMaven | RM-2 | Increase RR 24->35 | VC | 433 | 35 | 5 | 26.0 | 18.0 | 1.0 | 15.1 |  |  |  |  | Dynamic hyperinflation raises PEEPtot and Pplat |
| RTMaven | RM-3 | Increase Flow 60->90 | VC | 511 | 24 | 5 | 30.0 | 16.0 | 0.0 | 12.2 |  |  |  |  | +5 cmH2O resistive PIP with Pplat unchanged |
| RTMaven | RM-4 | Increase PEEP 5->15 | VC | 490 | 24 | 15 | 35.0 | 26.0 | 0.0 | 11.6 |  |  |  |  | Linear +10 cmH2O shift in PIP and Pplat |
| RTMaven | RM-5 | Switch to PC (12 over 5) | PC | 451 | 24 | 5 | 17.0 |  | 0.0 | 10.7 |  |  |  |  | Square Paw decelerating flow |
| RTMaven | RM-6 | Switch to APRV 25/0 4.5/0.5 | APRV | 654 | 16 | 0 | 26.0 |  | 3.0 | 7.8 |  |  |  |  | PEF 107 End-flow 47% Pmean 22.7 |
| RTMaven | RM-7 | ARDS Severe (C=20 R=12) | VC | 500 | 24 | 5 | 41.0 | 30.0 | 0.0 |  |  |  |  |  | Driving pressure jumps from 10 to 25 |
| RTMaven | RM-8 | Asthma Severe EFL (R=30) | VC | 424 | 12 | 5 | 82.0 | 51.0 | 1.0 | 5.0 |  |  |  |  | Severe expiratory flow limitation and air trapping |
| RTMaven | RM-9 | PRVC in Asthma (Pmax 35) | PRVC | 374 | 25 | 5 | 17.0 |  | 0.0 | 9.2 |  |  |  |  | Adapts driving pressure breath-by-breath toward target VT |
| SMV_Vento | SV-0 | Normal VCV baseline | VCV | 500 | 15 | 5 | 17.2 | 15.0 | 0.0 | 7.5 |  |  |  |  | Total Mechanical Power 11.03 J/min |
| SMV_Vento | SV-1 | Increase VT 500->700 | VCV | 700 | 15 | 5 | 21.2 | 19.0 | 0.0 | 10.5 |  |  |  |  | Power jumps 11.03->17.49 J/min (quadratic elastic) |
| SMV_Vento | SV-2 | Increase RR 15->30 | VCV | 500 | 30 | 5 | 17.2 | 15.0 | 0.1 | 15.0 |  |  |  |  | Power doubles linearly 11.03->22.05 J/min |
| SMV_Vento | SV-3 | Increase Flow 60->100 | VCV | 500 | 15 | 5 | 20.5 | 15.0 | 0.0 | 7.5 |  |  |  |  | Resistive power rises 1.84->3.06 J/min |
| SMV_Vento | SV-4 | Increase PEEP 5->15 | VCV | 500 | 15 | 15 | 27.2 | 25.0 | 0.0 | 7.5 |  |  |  |  | Static power triples 3.68->11.03 J/min |
| SMV_Vento | SV-5 | Mode PCV Pinsp 15 | PCV | 860 | 15 | 5 | 22.7 | 22.7 | 0.0 | 12.9 |  |  |  |  | Total power 23.83 J/min PL=17.7 |
| SMV_Vento | SV-6 | Mode ASV 100% MV | ASV | 221 | 32 | 5 | 11.6 | 9.4 | 0.0 | 7.1 |  |  |  |  | Otis least-work selects low VT high RR (Power 8.44 J/min) |
| SMV_Vento | SV-7 | ARDS preset (C=25 R=12) | VCV | 500 | 15 | 5 | 34.2 | 25.0 | 0.0 | 7.5 |  |  |  |  | Tidal elastic power doubles 3.68->7.35 J/min |
| SMV_Vento | SV-8 | COPD preset (C=70 R=20) | VCV | 500 | 15 | 5 | 29.3 | 12.1 | 3.7 | 7.5 |  |  |  |  | Tau=1.40s generates 3.7 Auto-PEEP and 7.35 resistive power |
| Ben_Fabry | BF-0 | PC Spont ETT 7mm Cath 0mm | PC | 563 | 30 | 5 |  |  | 5.5 |  |  |  |  |  | Baseline iPEEP 10.5 mbar at RR 30 |
| Ben_Fabry | BF-1 | Insert Bronchoscope OD 5mm | PC | 447 | 30 | 5 |  |  | 8.6 |  |  |  |  |  | Annular obstruction raises iPEEP +3.1 and drops VT -116 mL |
| Ben_Fabry | BF-2 | Decrease C 50->20 | PC | 382 | 30 | 5 |  |  | 0.1 |  |  |  |  |  | Lower tau empties better but VT drops sharply |
| Ben_Fabry | BF-3 | Increase Raw 1->20 | PC | 545 | 30 | 5 |  |  | 8.7 |  |  |  |  |  | High resistance increases iPEEP to 13.7 mbar |
| ICU360 | IC-0 | Healthy 5-lobe baseline | VC-A/C | 450 | 14 | 5 | 16.5 | 9.5 | 0.0 | 6.3 | 7.39 | 41 | 192 | 100 | Series C_L=0.17 + C_cw=0.24 -> Crs=99 mL/cmH2O |
| ICU360 | IC-2 | Increase RR 14->28 | VC-A/C | 372 | 28 | 5 | 16.5 | 9.6 | 0.8 | 10.4 | 7.56 | 28 | 206 | 100 | End-exp flow -7 L/min traps ~82 mL |
| ICU360 | IC-4 | Increase Flow 60->100 | VC-A/C | 450 | 14 | 5 | 21.2 | 9.5 | 0.0 | 6.3 | 7.39 | 41 | 192 | 100 | Ppeak +4.7 Pplat unchanged Raw=7.0 |
| ICU360 | IC-5 | Square->Decelerating Flow | VC-A/C | 449 | 14 | 5 | 12.3 | 9.6 | 0.0 | 6.3 | 7.39 | 41 | 191 | 100 | Lower Ppeak (16.5->12.3) longer Ti (0.95->1.66s) |
| ICU360 | IC-8 | ARDS-like 5-lobe preset | VC-A/C | 419 | 20 | 10 | 25.4 | 17.9 | 0.0 | 8.4 | 7.41 | 39 | 69 | 93 | Heterogeneous collapse 30% shunt P/F=115 |
| ICU360 | IC-9 | High-R Obstruction COPD | VC-A/C | 450 | 16 | 5 | 40.0 | 10.7 | 3.0 | 7.2 | 7.27 | 54 | 155 | 99 | Hits 40 cmH2O high-pressure ceiling; ~236 mL trapped |
| ICU360 | IC-11 | Right PTX / Mainstem | VC-A/C | 297 | 14 | 5 | 40.0 |  | 0.0 | 6.8 | 7.29 | 51 | 181 | 100 | 3 right lobes excluded -> hits pressure limit & drops VTe |
| CANVENT | CV-1 | Pt #1 COPD Stored Run | VCV | 500 | 20 | 10 | 34.0 | 18.0 | 14.0 | 10.0 | 7.45 | 44.9 | 94 | 96 | Auto-PEEP 14 drops CO=3.07 and MAP=52 mmHg (needs fluids/lower RR) |
| VentSim | VS-0 | VC-AC Decel baseline | VC-AC | 450 | 16 | 5 | 14.0 | 13.0 | 0.0 | 7.2 | 7.45 | 34 | 237 | 100 | Baseline Cstat 60 Cdyn 48 MAP 88 |
| VentSim | VS-3 | Increase PEEP 5->15 | VC-AC | 450 | 16 | 15 | 24.0 | 23.0 | 0.0 | 8.6 | 7.52 | 26 | 248 | 100 | Paw shifts +10; MAP drops 88->85 mmHg |
| VentSim | VS-5 | Increase Raw 8->30 (Square) | VC-AC | 384 | 16 | 5 | 27.0 | 14.0 | 2.2 | 6.1 | 7.43 | 38 | 235 | 100 | Ppeak-Pplat gap=13 Cdyn 40->17 while Cstat stays 60 |
| VentSim | VS-6 | Decrease Cst 60->25 (Square) | VC-AC | 450 | 16 | 5 | 27.0 | 23.0 | 0.0 | 7.2 | 7.44 | 34 | 237 | 100 | Ppeak and Pplat rise in parallel (gap=4) |
| VentSim | VS-7b | PC-AC + Decrease Cst 60->25 | PC-AC | 372 | 16 | 5 | 20.0 | 20.0 | 0.0 | 5.9 | 7.50 | 32 | 246 | 100 | Fixed Ppeak=20; VTe plummets >50% (773->372 mL) |
| VentSim | VS-8 | PSV with Pmus 8 | PSV | 897 | 16 | 5 | 17.0 | 20.0 | 0.0 | 14.5 | 7.53 | 20 | 251 | 100 | High VT alarm triggered by combined PS 12 + Pmus 8 |
| TracingsMD | TM-0 | Pulse 4.3.2 VC-CMV baseline | VC-CMV | 378 | 16 | 5 | 18.0 | 12.0 | 0.1 | 6.0 | 7.38 | 43.3 | 139 | 99 | Circuit compliance delivers 378 of 400 mL set; FRC 1.7 L |
| TracingsMD | TM-1 | Increase VT 400->600 (+13m) | VC-CMV | 566 | 16 | 5 | 24.0 | 15.0 | 0.1 | 9.0 | 7.62 | 23.9 | 152 | 100 | Severe respiratory alkalosis; Low EtCO2 alarm |
| TracingsMD | TM-3 | Increase PEEP 5->15 (+2m) | VC-CMV | 377 | 16 | 15 | 27.0 | 21.0 | 0.1 | 6.0 | 7.52 | 30.5 | 142 | 99 | FRC jumps 1.8->2.3 L Cstat 56->68 HR rises 67->75 to defend MAP 95 |
| TracingsMD | TM-5 | PC-CMV + C x0.50 | PC-CMV | 299 | 16 | 5 | 20.0 |  | 0.0 | 4.5 | 7.64 | 22.8 | 154 | 100 | VTe collapses 667->299 mL triggering Low MV and Low VTe alarms |
| TracingsMD | TM-6 | PC (VT target) + C x0.50 | PRVC | 416 | 16 | 5 | 20.0 |  | 0.0 | 6.6 | 7.54 | 28.7 | 141 | 99 | Auto-regulates back to target ~400 mL |
| TracingsMD | TM-7 | VC-CMV Severe Bronchospasm | VC-CMV | 376 | 16 | 5 | 32.0 | 13.0 | 1.5 | 6.0 |  | 27.3 | 123 | 99 | Raw triples 11->33 Ppeak 18->32 Pplat unchanged iPEEP 1.5 |
| OpenVentSim | OVS-1 | Cipulli 2026 Case 1 ARDS H1N1 | VC | 480 | 24 | 12 |  |  | 0.0 | 11.5 |  | 48.7 | 84 |  | Qs=0.27 VD_Enghoff=0.50 (true 0.47) P/F=129 |
| OpenVentSim | OVS-2 | Cipulli 2026 Case 2 Pneumococcal ARDS | VC | 380 | 28 | 14 |  |  | 0.0 | 10.6 |  | 58.4 | 66 |  | Qs=0.42 VD_Enghoff=0.56 overestimates true 0.52 due to shunt |
| OpenVentSim | OVS-3 | Cipulli 2026 Case 3 Severe Asthma | VC | 650 | 8 | 5 |  |  | 14.0 | 5.2 |  | 57.2 |  |  | Auto-PEEP 14 yields EtCO2 63 > PaCO2 57.2 (negative VD/VT -0.10) |
| OpenVentSim | OVS-4 | Cipulli 2026 Case 4 COVID PEEP 18->10 | VC | 480 | 18 | 10 |  | 18.1 | 0.0 | 8.6 |  | 42.8 |  |  | Pplat 30->18.1 Crs 40->59 PaCO2 45.9->42.8 via Fowler dead space drop |


---

# PARTE III · Todas las Combinaciones de Variables y Respuestas (Causa → Efecto)

> Compendio completo de los 15 modos ventilatorios, matrices combinatorias de cambios de parámetros y su impacto multiorgánico, las 9 asincronías y las ecuaciones maestras.


## 3.1 Matriz Maestra de Combinaciones, Modos, Asincronías y Ecuaciones

Síntesis unificada del comportamiento observado y validado empíricamente en los **7 ecosistemas de simuladores** (`xLung`, `RTMaven`, `SMV Vento`, `Ben Fabry`, `ICU 360`, `Vanderbilt CANVENT`, `VentEducation` y `TracingsMD`).

---

## 1. Taxonomía Maestra de los 15 Modos Ventilatorios

| Familia | Modo | Trigger | Límite | Ciclado | Variable garantizada | Variable dependiente | Indicación principal | Riesgo crítico |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Volumen** | **VC-CMV / A/C VCV** | Tiempo / Pac | Flujo y onda | Volumen ($V_T$) | $V_T$ y $\dot{V}_E$ mínimo | $P_{\text{pico}}, P_{\text{plat}}$ | Inicio en SDRA, neurocrítico, control estricto de $V_T$ | Barotrauma si $\downarrow C / \uparrow R$; hambre de flujo |
| **Presión** | **PC-CMV / A/C PCV** | Tiempo / Pac | Presión ($\Delta P$) | Tiempo ($T_i$) | $P_{\text{pico}} = \text{PEEP}+\Delta P$ | $V_T$ y $\dot{V}_E$ | Limitación de pico, mejor sincronía de flujo | Hipoventilación brusca si cae $C_{\text{st}}$ o hay broncoespasmo (verificado en VentSim: $V_T$ cayó `773→372 mL`, y en TracingsMD: `667→299 mL`) |
| **Dual adaptativo** | **PRVC / Adaptive PC / PC(VT)** | Tiempo / Pac | Presión autoajustada | Tiempo ($T_i$) | $V_T$ objetivo con flujo desacelerante | $P_{\text{insp}}$ ciclo a ciclo | Estabilizar $V_T$ con menor $P_{\text{pico}}$ | Reducción paradójica del soporte cuando sube $P_{\text{mus}}$ (esfuerzo excesivo / P-SILI) |
| **Intermitente** | **SIMV-VC / SIMV-PC** | Tiempo (mand) + Pac (PS) | Flujo/Presión | Vol/Tiempo + Flujo | $\dot{V}_E$ mandatoria base | Esfuerzo en ciclos espontáneos | Transición histórica (hoy superada por PSV) | Mayor WOB y asincronía en frontera mandatorio/espontáneo |
| **Espontáneo** | **PSV** | Paciente | Presión (`PS`) | Flujo (`% pico`) | Confort y patrón neural | $V_T$, FR, $\dot{V}_E$ | Destete (weaning) y soporte parcial | Apnea si falla drive; ciclado tardío en EPOC (subir Esens 40–55%); ciclado fallido con fugas |
| **Espontáneo** | **CPAP** | Paciente | Presión basal | Paciente | Presión continua / CRF | Toda la ventilación | Prueba de ventilación espontánea (PVE), EAP, SAOS | Ninguna asistencia inspiratoria; fatiga en falla ventilatoria |
| **Bifásico / Reclut.** | **APRV** | Tiempo + Espont. | `P-high / P-low` | `T-high / T-low` | Alta $P_{\text{media}}$ con respiración espontánea | $V_{\text{rel}}$, Auto-PEEP intencional | Hipoxemia refractaria / reclutamiento alveolar | Auto-PEEP excesiva o desreclutamiento si `End flow` sale de `50–75% PEF`; $V_T$ grande si $P_{\text{mus}}$ intenso |
| **Proporcional** | **PAV / NAVA** | Paciente / `Edi` | Proporcional a $P_{\text{mus}}$ o `Edi` | Flujo / Caída `Edi` | Sincronía neuroventilatoria | Presión y $V_T$ | Asincronías refractarias, destete difícil | *Runaway* (PAV) si se sobrestima $C/R$; requiere sonda `Edi` (NAVA) |
| **Lazo cerrado** | **ASV** | Pac / Tiempo | Presión auto (Otis) | Auto | `%MinVol` con mínimo trabajo | Par ($V_T$, FR) | Ventilación adaptativa desde intubación a destete | Caja negra: vigilar que $V_T$ no exceda 6–8 mL/kg en SDRA |
| **Alta frecuencia** | **HFOV** | Oscilación | `Mean Paw` + `ΔP` | Frecuencia (`3–12 Hz`) | $P_{\text{media}}$ constante, $V_T < V_D$ | Eliminación $\text{CO}_2$ ($\propto f^{-1}\cdot \Delta P^2$) | Rescate histórico en SDRA refractario | Inestabilidad hemodinámica, sedación profunda/parálisis |
| **VNI** | **Bilevel / VAPS** | Paciente | `IPAP/EPAP` (o auto $V_T$) | Flujo / Respaldo | Evitar intubación en EPOC/EAP | Tolerancia a fugas | Exacerbación EPOC hipercápnica, EAP | Asincronía por fuga de mascarilla, broncoaspiración si sopor |

---

## 2. Matriz Combinatoria Completa: Cambio de Perilla $\times$ Respuesta Multiorgánica

| Variable modificada | $P_{\text{pico}}$ | $P_{\text{plat}}$ | $P_{\text{pico}}-P_{\text{plat}}$ | $\Delta P$ | $P_{\text{media}}$ | Auto-PEEP | $V_T$ | $\dot{V}_E$ | $P_a\text{CO}_2$ | $P_a\text{O}_2$ | MAP / CO | Poder Mecánico |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$\uparrow V_T$ (VCV)** | $\uparrow\uparrow$ | $\uparrow\uparrow$ | $=$ | $\uparrow\uparrow$ | $\uparrow$ | $\uparrow$ *(si $T_e$ corto)* | $\uparrow\uparrow$ | $\uparrow\uparrow$ | $\downarrow\downarrow$ | $\uparrow$ leve | $\downarrow$ leve | **$\uparrow\uparrow\uparrow$** (cuadrático en $\Delta P$) |
| **$\uparrow \text{FR}$ (VCV)** | $=$ *(o $\uparrow$ si Auto-PEEP)* | $=$ *(o $\uparrow$)* | $=$ | $=$ | $\uparrow$ | **$\uparrow\uparrow$** *(si $T_e < 3\tau$)* | $=$ | $\uparrow\uparrow$ | $\downarrow\downarrow$ | $\uparrow$ leve | $\downarrow$ *(si Auto-PEEP)* | **$\uparrow\uparrow$** (lineal en FR) |
| **$\uparrow \text{Flujo}$ (VCV)** | **$\uparrow\uparrow$** | $=$ | **$\uparrow\uparrow$** | $=$ | $\downarrow$ leve | **$\downarrow\downarrow$** (más $T_e$) | $=$ | $=$ | $=$ | $=$ | $\uparrow$ *(si baja Auto-PEEP)* | $\uparrow$ (componente resistivo) |
| **Onda `Square → Decel` (VCV)** | **$\downarrow\downarrow$** | $=$ | $\downarrow\downarrow$ | $=$ | $\uparrow$ | $\uparrow$ *(alarga $T_i$)* | $=$ | $=$ | $=$ | $\uparrow$ leve | $=$ | $\downarrow$ resistivo |
| **$\uparrow \text{Pausa Insp.}$** | $=$ | Permite medir | Permite medir | Permite medir | $\uparrow$ | $\uparrow$ *(acorta $T_e$)* | $=$ | $=$ | $=$ | $\uparrow$ leve | $=$ | $=$ |
| **$\uparrow \Delta P$ (PCV) / $\uparrow \text{PS}$ (PSV)** | $\uparrow\uparrow$ | $\uparrow\uparrow$ | $=$ | $\uparrow\uparrow$ | $\uparrow$ | $\uparrow$ | **$\uparrow\uparrow$** | $\uparrow\uparrow$ | $\downarrow\downarrow$ | $\uparrow$ leve | $\downarrow$ leve | $\uparrow\uparrow$ |
| **$\uparrow T_i$ (PCV)** | $=$ | $\uparrow$ *(hasta $3\tau$)* | $\downarrow$ | $\uparrow$ | $\uparrow\uparrow$ | $\uparrow\uparrow$ | $\uparrow$ *(hasta $C\cdot\Delta P$)* | $\uparrow$ | $\downarrow$ | $\uparrow$ | $\downarrow$ | $\uparrow$ |
| **$\uparrow \text{Rise Time}$ (más lento)** | $=$ *(o $\downarrow$ overshoot)* | $=$ | $\downarrow$ flujo inicial | $=$ | $\downarrow$ leve | $=$ | $\downarrow$ leve | $\downarrow$ leve | $=$ | $=$ | $=$ | $\downarrow$ leve *(pero riesgo hambre de flujo)* |
| **$\uparrow \text{Cycling-off}$ (`25→50%` PSV)** | $=$ | $\downarrow$ | $=$ | $\downarrow$ | $\downarrow$ | **$\downarrow\downarrow$** (EPOC) | $\downarrow$ | $\downarrow$ leve | $=$ / $\uparrow$ leve | $=$ | $\uparrow$ *(menos atrapamiento)* | $\downarrow$ |
| **$\uparrow \text{PEEP}$ (Pulmón reclutable)** | $\uparrow$ | $\uparrow$ *(menos que $\Delta\text{PEEP}$)* | $=$ | **$\downarrow$** | $\uparrow\uparrow$ | $=$ | $=$ (VC) / $\uparrow$ (PC) | $=$ | $=$ | **$\uparrow\uparrow\uparrow$** ($\downarrow$ shunt) | **$\downarrow$** (comprime retorno venoso) | $\uparrow$ estático |
| **$\uparrow \text{PEEP}$ (No reclutable / sobredist.)** | $\uparrow\uparrow$ | $\uparrow\uparrow$ *(mayor que $\Delta\text{PEEP}$)* | $=$ | **$\uparrow\uparrow$** | $\uparrow\uparrow$ | $=$ | $=$ (VC) / $\downarrow$ (PC) | $=$ | **$\uparrow$** ($\uparrow V_D/V_T$) | $=$ / $\downarrow$ | **$\downarrow\downarrow$** (hipotensión) | **$\uparrow\uparrow$** |
| **$\uparrow \text{FiO}_2$** | $=$ | $=$ | $=$ | $=$ | $=$ | $=$ | $=$ | $=$ | $=$ | **$\uparrow\uparrow$** *(limitado si Shunt $>30\%$)* | $=$ | $=$ |
| **Decúbito Prono (SDRA)** | $\downarrow$ leve | $\downarrow$ leve | $=$ | $\downarrow$ leve | $=$ | $=$ | $=$ | $=$ | $\downarrow$ leve | **$\uparrow\uparrow\uparrow$** ($\downarrow$ shunt ~25–35%) | $=$ / $\uparrow$ | $\downarrow$ leve |

---

## 3. Matriz Diagnóstica: Patologías y Perturbaciones $\times$ Huella en el Ventilador

| Patología / Perturbación | $P_{\text{pico}}$ (VCV) | $P_{\text{plat}}$ (VCV) | $P_{\text{pico}}-P_{\text{plat}}$ | $V_T$ (PCV) | Auto-PEEP / $\tau$ | Huella específica en curvas / bucles | Manejo prioritario |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| **Broncoespasmo / Asma / Secreciones / TET acodado / Broncoscopio** | **$\uparrow\uparrow\uparrow$** | $=$ *(salvo Auto-PEEP)* | **$\uparrow\uparrow\uparrow$** (`> 5–10`) | $\downarrow$ | **$\uparrow\uparrow$** ($\tau > 1.2\text{ s}$) | Flujo esp. aplanado/cóncavo ("cuchara" en F–V); **diente de sierra** en secreciones; en Fabry un broncoscopio `5 mm` en TET `7 mm` subió iPEEP `+3.1` y bajó $V_T$ `-116 mL` | Aspirar, broncodilatadores, $\downarrow$ FR, $\uparrow$ flujo, descartar acodamiento |
| **SDRA / Edema pulmonar / Neumonía / Fibrosis ($\downarrow C_L$)** | $\uparrow\uparrow$ | **$\uparrow\uparrow$** | $=$ (`< 5`) | **$\downarrow\downarrow\downarrow$** | Bajo ($\tau \sim 0.3\text{ s}$) | Pendiente P–V acostada; hipoxemia refractaria a $\text{FiO}_2$ si Shunt $>30\%$ | $V_T$ 4–6 mL/kg IBW, $P_{\text{plat}} \le 30$, $\Delta P < 15$, titular PEEP, Prono si P/F $<150$ |
| **Obesidad / Hipertensión Abdominal ($\downarrow C_{\text{cw}}$)** | $\uparrow\uparrow$ | $\uparrow\uparrow$ | $=$ | $\downarrow$ | Variable | **$P_{\text{es,ee}}$ elevada** (`> 12–15`), pero **$P_L = P_{\text{aw}} - P_{\text{es}}$ es normal o negativa** al final de espiración | Medir $P_{\text{es}}$: titular PEEP para $P_{L,\text{ee}} \ge 0\text{–}2\text{ cmH}_2\text{O}$ (RTMaven) |
| **Neumotórax a tensión / Intubación selectiva derecha** | **$\uparrow\uparrow\uparrow$** *(choca Pmax)* | **$\uparrow\uparrow$** | $=$ | $\downarrow\downarrow$ | $\uparrow$ | Caída brusca de $C_{\text{st}}$ (~50%), exclusión unilateral, hipotensión severa en neumotórax | Descompresión inmediata / retirar TET 2–3 cm |
| **Fuga de circuito / Cuff / Fístula broncopleural** | $\downarrow$ | $\downarrow$ | $=$ | $\uparrow V_{Ti}, \downarrow V_{Te}$ | $\downarrow$ | **$V_{Te} \ll V_{Ti}$**, bucle volumen no cierra en 0 (cae vertical al eje), retraso de ciclado en PSV | Revisar balón/circuito, cambiar a modo ciclado por tiempo si fístula |
| **EPOC con Hiperinsuflación Dinámica** | $\uparrow$ | $\uparrow$ *(por Auto-PEEP)* | $\uparrow\uparrow$ | $\downarrow$ | **$\uparrow\uparrow\uparrow$** ($\tau \sim 2.5\text{ s}$) | Flujo espiratorio no retorna a 0 antes del siguiente ciclo; esfuerzos inefectivos; hipotensión por compresión cava (CANVENT: MAP `52 mmHg`) | $\downarrow$ FR, $\uparrow$ flujo, onda cuadrada, PEEP externa ~75–85% de Auto-PEEP, bolo de fluidos si hipotensión |

---

## 4. Atlas Completo de las 9 Asincronías Paciente–Ventilador

| # | Asincronía | Fase | Mecanismo exacto | Huella inequívoca en curvas | Corrección exacta |
| :-: | :--- | :---: | :--- | :--- | :--- |
| 1 | **Esfuerzo inefectivo** (*Missed trigger*) | Disparo | $P_{\text{mus}} < \text{Auto-PEEP} + |\text{Sens}|$ | Caída negativa de $P_{\text{aw}}$ y deflexión positiva en flujo espiratorio sin disparo | Reducir Auto-PEEP ($\downarrow$ FR, $\uparrow$ flujo), PEEP externa ~80% Auto-PEEP, sensibilizar trigger |
| 2 | **Disparo retrasado** (*Delayed trigger*) | Disparo | Sensibilidad dura o Auto-PEEP moderada | Retraso $>100\text{–}150\text{ ms}$ entre inicio de $P_{\text{mus}}$/$P_{\text{es}}$ y subida de $P_{\text{aw}}$ | Mejorar sensibilidad (flujo `1–2 L/m`), reducir Auto-PEEP |
| 3 | **Autodisparo** (*Auto-trigger*) | Disparo | Fugas, condensación en tubuladura u oscilaciones cardíacas | Ciclos extra sin caída de $P_{\text{es}}$/$P_{\text{mus}}$ | Eliminar fuga/agua, hacer trigger menos sensible (p. ej. presión `-2` o flujo `3–4`) |
| 4 | **Disparo reverso** (*Reverse triggering*) | Disparo / Insp | Reflejo de arrastre (*entrainment*) diafragmático inducido por un ciclo mandatorio en paciente sedado (`1:1`, `1:2`, `1:3`) | Contracción de $P_{\text{mus}}$/$P_{\text{es}}$ inicia **después** del inicio pasivo del ventilador (~0.3–0.6 s); puede generar doble disparo o *pendelluft* | Disminuir sedación o cambiar modo / subir FR para romper el arrastre (o bloqueo NM si SDRA severo) |
| 5 | **Hambre de flujo** (*Flow starvation*) | Inspiración | Demanda inspiratoria alta ($P_{\text{mus}}$) excede el flujo fijo en VCV | Concavidad ("mordida" / *scooping*) en $P_{\text{aw}}(t)$ durante inspiración | Subir flujo en VCV (`60–80 L/m`), acelerar `Rise time` o cambiar a PCV/PSV |
| 6 | **Doble disparo** (*Breath stacking*) | Ciclado | $T_{i,\text{vent}} < T_{\text{mus}}$: el esfuerzo persiste al terminar la inspiración y dispara un 2.º ciclo inmediato | Dos ciclos pegados con volumen apilado (~$2\times V_T$) y $P_{\text{pico}}$ alta | Prolongar $T_i$ (bajar flujo/rampa en VCV o subir $T_i$ en PCV), revisar $V_T$ y analgesia/sedación |
| 7 | **Ciclado precoz** (*Early cycling*) | Ciclado | El ventilador corta la inspiración antes del fin de $T_{\text{mus}}$ | Muesca positiva / deformación en el pico espiratorio temprano justo al ciclar | Prolongar $T_i$ en PCV o bajar `Cycling-off` (`15–20%`) en PSV |
| 8 | **Ciclado tardío** (*Late cycling*) | Ciclado | $T_{i,\text{vent}} > T_{\text{mus}}$ (clásico en EPOC en PSV con `Cycling-off` bajo o fugas) | Pico teleinspiratorio en $P_{\text{aw}}$ por contracción espiratoria activa + hiperinsuflación | **Subir `Cycling-off` a `40–55%`** en PSV, reducir `PS`, acortar $T_i$ en PCV, corregir fugas |
| 9 | **Espiración activa** ($\Delta P_{\text{ga}}$) | Espiración | Reclutamiento de músculos abdominales para forzar el vaciado | Aumento de $P_{\text{es}}$ al final de espiración (simula $P_{\text{es,ee}}$ falsamente alta y sobreestima Auto-PEEP) | Tratar obstrucción/hipercapnia, ajustar PEEP/PS; no confundir con sobredistensión pasiva |

---

## 5. Compendio Unificado de Ecuaciones Fisiológicas

1. **Ecuación de movimiento con resistencia espiratoria asimétrica y pared torácica**:
   $$P_{\text{aw}}(t) + P_{\text{mus}}(t) = R_{\text{insp/exp}}\,\dot{V}(t) + \frac{V(t)}{C_{\text{RS}}} + \text{PEEP}_{\text{tot}}, \qquad \frac{1}{C_{\text{RS}}} = \frac{1}{C_L} + \frac{1}{C_{\text{cw}}}$$
2. **Presión esofágica y transpulmonar**:
   $$P_{\text{es}}(t) = P_{\text{es,basal}} + \frac{V(t)}{C_{\text{cw}}} - P_{\text{mus}}(t), \qquad P_L(t) = P_{\text{aw}}(t) - P_{\text{es}}(t)$$
3. **Constante de tiempo y Auto-PEEP en espiración pasiva**:
   $$\tau_{\text{exp}} = R_{\text{exp}} \cdot C_{\text{RS}}, \qquad \text{Auto-PEEP} = \frac{V_T / C_{\text{RS}}}{e^{T_e/\tau_{\text{exp}}} - 1}$$
4. **Libro Contable de Poder Mecánico (J/min)**:
   $$\text{MP}_{\text{estático}} = 0.098\,\text{PEEP}\cdot\dot{V}_E, \quad \text{MP}_{\text{tidal}} = 0.049\,\Delta P\cdot\dot{V}_E, \quad \text{MP}_{\text{resistivo}} = 0.049\,(R\dot{V})\cdot\dot{V}_E$$
   $$\text{MP}_{\text{Gattinoni}} = 0.098 \cdot f \cdot V_T \cdot \left(P_{\text{pico}} - \tfrac{1}{2}\Delta P\right)$$
5. **Ecuación de Otis (frecuencia de mínimo trabajo, base de ASV)**:
   $$f_{\text{ópt}} = \frac{\sqrt{1 + 4\pi^2\,\tau\,\frac{\dot{V}_A}{V_D}} - 1}{2\pi^2\,\tau}$$
6. **Ventilación alveolar, Davenport, Gas Alveolar y Shunt de Berggren**:
   $$P_a\text{CO}_2 = \frac{0.863\,\dot{V}\text{CO}_2}{\dot{V}_E(1 - V_D/V_T)}, \qquad P_A\text{O}_2 = F_i\text{O}_2(P_B - P_{\text{H}_2\text{O}}) - \frac{P_a\text{CO}_2}{R_Q}, \qquad C_a\text{O}_2 = C_{c'}\text{O}_2 - \frac{Q_s/Q_t}{1 - Q_s/Q_t}\,C_{(a-\bar{v})}\text{O}_2$$
7. **Acoplamiento Cardiopulmonar (CANVENT / VentSim)**:
   $$\Delta \text{CO} \propto -k_{\text{itp}}\cdot \max(0, P_{\text{media}} + 0.6\,\text{Auto-PEEP} - 6) + k_{\text{fluidos}}\cdot N_{\text{bolos}}, \qquad \text{MAP} \approx \text{CO} \cdot \text{RVS}$$


---

# PARTE IV · Fisiología y Fisiopatología del Sistema Respiratorio

> Tratado íntegro del recorrido del aire desde la vía aérea superior al alvéolo y la mitocondria, leyes físicas y cambios fisiopatológicos en EPOC, Asma, Fibrosis, SDRA y combinaciones estructurales.


## 4.1 Fisiología y Física Respiratoria Completa

Este tratado recorre el viaje completo del aire desde el ambiente hasta el capilar pulmonar y la mitocondria, detallando las leyes físicas exactas, los gradientes de presión, la mecánica toracopulmonar y las interacciones hemodinámicas que sustentan la respiración normal y la ventilación mecánica.

---

## 1. Arquitectura Funcional y Recorrido del Aire (Las 23 Generaciones de Weibel)

El árbol respiratorio se divide en **23 generaciones dicotómicas** agrupadas en dos zonas funcionalmente opuestas:

| Zona | Generaciones (Weibel) | Estructuras | Área transversal total | Mecanismo de transporte | Función principal |
| :--- | :---: | :--- | :---: | :--- | :--- |
| **Vía aérea superior** | — | Nariz, faringe, laringe | ~2–4 $\text{cm}^2$ | Flujo turbulento | Calienta a $37\,^\circ\text{C}$, humidifica al 100% ($P_{\text{H}_2\text{O}} = 47\text{ mmHg}$) y filtra partículas $> 5\text{–}10\,\mu\text{m}$ (~50% de la resistencia total en respiración nasal) |
| **Zona de conducción** | `0 – 16` | Tráquea (`0`), bronquios principales (`1`), lobares/segmentarios (`2–4`), bronquiolos terminales (`16`) | Tráquea `2.5 cm²` → Bronquiolos termin. `~180 cm²` | Convección (flujo másico) | Conduce el aire sin intercambio gaseoso; constituye el **espacio muerto anatómico** ($V_{DA} \approx 2\text{ mL/kg} \approx 150\text{ mL}$) |
| **Zona respiratoria** | `17 – 23` | Bronquiolos respiratorios (`17–19`), conductos alveolares (`20–22`), sacos alveolares (`23`, ~300–500 millones de alvéolos) | Explosión exponencial: **`> 10,000 cm²`** (superficie total `~70–100 m²`) | **Difusión molecular** (la velocidad convectiva cae casi a 0) | Intercambio gaseoso a través de la membrana alveolocapilar (espesor `0.2–0.5 μm`) |

---

## 2. Física del Flujo Aéreo y Resistencia ($R_{\text{aw}}$)

Para que el aire entre a los pulmones debe existir un gradiente de presión $\Delta P = P_{\text{boca}} - P_{\text{alv}}$. La oposición a ese flujo es la **resistencia de la vía aérea ($R_{\text{aw}}$)**:

$$\dot{V} = \frac{\Delta P}{R_{\text{aw}}} \iff \Delta P_{\text{resistivo}} = R_{\text{aw}} \cdot \dot{V}$$

### 2.1 Regímenes de flujo: Poiseuille, Reynolds y Rohrer
1. **Flujo laminar** (vías aéreas pequeñas, baja velocidad, número de Reynolds $Re < 2000$):
   $$R = \frac{8 \cdot \eta \cdot L}{\pi \cdot r^4}$$
   * **Ley de la cuarta potencia ($r^4$)**: reducir el radio de una vía aérea a la mitad (por broncoespasmo, edema o moco) **multiplica su resistencia por 16 veces** ($2^4 = 16$).
   * $\eta$ es la viscosidad del gas (por eso el *Heliox* —helio/oxígeno— ayuda en obstrucción de vía aérea grande, aunque más por densidad $\rho$ que por viscosidad).
2. **Número de Reynolds ($Re$)** (predice turbulencia):
   $$Re = \frac{2 \cdot r \cdot v \cdot \rho}{\eta}$$
   donde $\rho$ es la densidad del gas y $v$ la velocidad lineal. En tráquea y bronquios grandes (alta velocidad y bifurcaciones), $Re > 2000$ → **flujo turbulento**.
3. **Ecuación de Rohrer (flujo turbulento + transicional)**:
   $$\Delta P = K_1 \dot{V} + K_2 \dot{V}^2$$
   En flujo turbulento (tráquea, laringe, tubo endotraqueal), la presión necesaria crece con el **cuadrado del flujo** y depende de la **densidad $\rho$** del gas.

### 2.2 La gran paradoja de la resistencia en las vías pequeñas
* Aunque un bronquiolo individual tiene un radio diminuto, existen **millones en paralelo**. Como las resistencias en paralelo se suman por inversos ($\frac{1}{R_{\text{tot}}} = \sum \frac{1}{R_i}$), **más del 80% de la resistencia total reside en la tráquea y bronquios de mediano calibre (generaciones 0–7)**, mientras que las vías aéreas pequeñas ($< 2\text{ mm}$) aportan solo `~10–20%` en el sano ("zona silente del pulmón": pueden enfermarse gravemente antes de alterar la espirometría).
* **Tracción radial dependiente del volumen pulmonar**: a mayor volumen pulmonar, el parénquima tracciona hacia afuera las paredes bronquiolares abriéndolas → **$R_{\text{aw}}$ cae hiperbólicamente al subir el volumen pulmonar** y se dispara cerca del Volumen Residual.

### 2.3 Punto de Igual Presión (EPP) y Resistor de Starling (Compresión Dinámica Espiratoria)
Durante una espiración pasiva tranquila, $P_{\text{pl}}$ permanece negativa (`-5 cmH₂O`), manteniendo las vías abiertas. En espiración forzada o en obstrucción, los músculos espiratorios hacen positiva $P_{\text{pl}}$ (p. ej. `+20 cmH₂O`):
* En el alvéolo: $P_{\text{alv}} = P_{\text{pl}} + P_{\text{el}} = +20 + 10 = +30\text{ cmH}_2\text{O}$.
* A medida que el aire sale hacia la boca, pierde presión por fricción resistiva ($R\cdot\dot{V}$). En un punto del bronquio la presión intraluminal cae hasta igualar a $P_{\text{pl}}$ (`+20 cmH₂O`): ese es el **Punto de Igual Presión (EPP)**.
* Aguas abajo del EPP (hacia la boca), $P_{\text{lumen}} < P_{\text{pl}}$ → la presión transmural se vuelve negativa y **comprime dinámicamente la vía aérea** (mecanismo de **resistor de Starling**). Desde ese instante, empujar más fuerte con los músculos abdominales aumenta $P_{\text{pl}}$ y $P_{\text{alv}}$ por igual pero **NO aumenta el flujo espiratorio** (limitación al flujo espiratorio, EFL): el flujo queda fijado solo por $P_{\text{el}} / R_{\text{upstream}}$.

---

## 3. Estática Pulmonar: Presiones, Interacción Pulmón–Pared y Tensión Superficial

### 3.1 Mapa completo de presiones respiratorias
* **$P_{\text{atm}}$ ($P_B$)**: presión atmosférica (`760 mmHg` a nivel del mar; se toma como `0 cmH₂O` de referencia).
* **$P_{\text{alv}}$**: presión dentro del alvéolo (`0 cmH₂O` al final de espiración e inspiración sin flujo; `-1 a -2 cmH₂O` durante inspiración tranquila; `+1 a +2 cmH₂O` en espiración tranquila).
* **$P_{\text{pl}}$** (estimada en clínica por **$P_{\text{es}}$**): presión intrapleural (`-5 cmH₂O` en CRF; cae a `-8 a -10 cmH₂O` en inspiración tranquila). Es negativa porque el pulmón tiende a colapsarse hacia adentro y la caja torácica tiende a expandirse hacia afuera.
* **Presión Transpulmonar ($P_L$)**: es la **única presión que realmente distiende (o lesiona) el parénquima pulmonar**:
  $$P_L = P_{\text{alv}} - P_{\text{pl}}$$
* **Presión Transtorácica ($P_{\text{cw}}$)**: distiende la pared torácica: $P_{\text{cw}} = P_{\text{pl}} - P_{\text{atm}}$.
* **Presión Transrespiratoria ($P_{\text{rs}}$)**: $P_{\text{rs}} = P_{\text{alv}} - P_{\text{atm}} = P_L + P_{\text{cw}}$.

```mermaid
flowchart LR
    C["Centro Respiratorio\n(Complejo pre-Bötzinger)"] --> M["Contracción Diafragma\n(P_mus ↑)"]
    M --> P["Caída P_pl\n(-5 → -9 cmH₂O)"]
    P --> PL["Aumento P_L = P_alv - P_pl\n(+5 → +9 cmH₂O)"]
    PL --> V["Expansión Alveolar\n(P_alv cae a -1.5 cmH₂O)"]
    V --> F["Gradiente P_atm > P_alv\n→ Ingreso de Flujo (V̇ = ΔP/R_aw)"]
    F --> G["Difusión Alveolocapilar\n(Ley de Fick · V/Q · Hb)"]
```

### 3.2 Capacidad Residual Funcional (CRF), Distensibilidad ($C$) y Elastancia ($E$)
* **CRF (~2.3–2.5 L)**: volumen de reposo al final de una espiración pasiva donde el retroceso elástico del pulmón hacia adentro iguala exactamente al retroceso de la caja torácica hacia afuera ($P_{\text{el,L}} + P_{\text{el,cw}} = 0$).
* **Distensibilidad (Compliance, $C = \Delta V / \Delta P$)** y **Elastancia ($E = 1/C = \Delta P / \Delta V$)**:
  * Pulmón sano: $C_L \approx 150\text{–}200\text{ mL/cmH}_2\text{O}$ ($E_L \approx 5\text{–}7\text{ cmH}_2\text{O/L}$).
  * Pared torácica sana: $C_{\text{cw}} \approx 150\text{–}200\text{ mL/cmH}_2\text{O}$ ($E_{\text{cw}} \approx 5\text{–}7\text{ cmH}_2\text{O/L}$).
  * **En serie (sistema respiratorio total)**:
    $$\frac{1}{C_{\text{rs}}} = \frac{1}{C_L} + \frac{1}{C_{\text{cw}}} \iff E_{\text{rs}} = E_L + E_{\text{cw}} \implies C_{\text{rs,sano}} \approx 75\text{–}100\text{ mL/cmH}_2\text{O}$$
  * **Transmisión de presión a la pleura**: $\frac{\Delta P_{\text{pl}}}{\Delta P_{\text{aw}}} = \frac{E_{\text{cw}}}{E_{\text{rs}}}$. A mayor rigidez de pared torácica (obesidad, hipertensión abdominal), **mayor fracción** de la presión del ventilador se transmite a la pleura y al corazón (reduciendo el retorno venoso), mientras que **menor fracción** distiende realmente el pulmón ($P_L$).

### 3.3 Tensión Superficial, Ley de Laplace, Surfactante e Interdependencia Alveolar
1. **Ley de Laplace para una esfera líquida (alvéolo)**:
   $$P_{\text{colapso}} = \frac{2 T}{r}$$
   Si la tensión superficial $T$ fuera constante (como en agua pura), un alvéolo pequeño ($r$ menor) tendría mayor presión interna y se vaciaría colapsándose dentro de un alvéolo grande vecino.
2. **Surfactante pulmonar** (producido por **neumocitos tipo II**, compuesto ~80% por fosfolípidos, principalmente **DPPC — dipalmitoilfosfatidilcolina**, y proteínas SP-A/B/C/D):
   * Reduce $T$ en un 70–90% y, crucialmente, **reduce $T$ proporcionalmente más cuanto más pequeño es el radio $r$** (al concentrarse las moléculas en la interfase al espirar). Así iguala las presiones entre alvéolos de distinto tamaño, aumenta $C_L$, mantiene los alvéolos secos (reduce la succión hidrostática capilar) y produce **histéresis** en la curva P–V.
3. **Interdependencia alveolar (Mead, 1970)**:
   * Los alvéolos comparten septos conectivos en una red tridimensional. Si un alvéolo tiende a colapsarse, los alvéolos vecinos inflados tiran de sus paredes manteniéndolo abierto; pero **si un alvéolo colapsa por completo** (como en SDRA), las paredes adyacentes sufren un **multiplicador de tensión local (*stress raiser*) de hasta $4\times$** la presión transpulmonar global!

### 3.4 Gravedad, Gradiente Pleural y Zonas de West
* Por el peso hidrostático del propio pulmón, $P_{\text{pl}}$ es más negativa en el ápex (`-8 a -10 cmH₂O`, o zona no dependiente) que en las bases (`-2 a -3 cmH₂O`, zona dependiente).
* **Consecuencia en ventilación**: en CRF los alvéolos apicales ya están muy distendidos (parte alta/plana de la curva P–V, menor compliance regional), mientras que los basales parten más pequeños (parte empinada de la curva P–V) y **reciben mayor ventilación por unidad de volumen** en respiración espontánea.
* **Zonas de West de perfusión**:
  * **Zona 1** ($P_A > P_a > P_v$): capilares colapsados → espacio muerto alveolar (no existe normalmente en reposo, pero **aparece con PEEP alto o hipovolemia**!).
  * **Zona 2** ($P_a > P_A > P_v$): flujo en "cascada" regulado por $P_a - P_A$.
  * **Zona 3** ($P_a > P_v > P_A$): capilares abiertos de forma continua → flujo máximo en bases.

---

## 4. Dinámica Respiratoria: Ecuación de Movimiento, Constante $\tau$ y Trabajo (WOB)

$$P_{\text{aw}}(t) + P_{\text{mus}}(t) = \underbrace{R_{\text{aw}} \cdot \dot{V}(t)}_{\text{Carga resistiva}} + \underbrace{\frac{V(t)}{C_{\text{rs}}}}_{\text{Carga elástica}} + \underbrace{\text{PEEP}_{\text{tot}}}_{\text{Carga umbral}}$$

* **Constante de tiempo ($\tau = R_{\text{aw}} \cdot C_{\text{rs}}$)**: tiempo necesario para que una unidad alveolar alcance el `63.2%` de su llenado o vaciado pasivo ante un escalón de presión (`1τ = 63%`, `2τ = 86%`, `3τ = 95%`, `4τ = 98%`).
  * Sano: $R \approx 5\text{–}8$, $C \approx 0.06\text{–}0.08 \implies \tau \approx 0.35\text{–}0.55\text{ s}$ (vaciado completo en `1.1–1.6 s`).
* **Trabajo respiratorio (WOB, Diagrama de Campbell)**:
  * En reposo, el WOB consume apenas `~2–3%` del $\dot{V}\text{O}_2$ total (`~0.3–0.5 J/L`), pero en insuficiencia respiratoria grave puede escalar al `25–40%` del consumo total de oxígeno, robando perfusión a otros órganos y precipitando acidosis láctica.
  * **Principio de mínimo trabajo (Otis, 1950)**: a $V_T$ alto predomina el trabajo elástico; a FR alta predomina el trabajo resistivo y el espacio muerto. Por eso el paciente restrictivo respira **rápido y superficial** y el obstructivo tiende a respirar **lento y profundo**.

---

## 5. Control de la Respiración

1. **Generador de ritmo**: **Complejo pre-Bötzinger** (bulbo ventrolateral), grupos respiratorios dorsal (DRG, inspiración) y ventral (VRG, espiración activa), modulados por centros protuberanciales (neumotáxico y apnéustico).
2. **Quimiorreceptores centrales** (superficie ventral del bulbo): sensan el **pH del LCR**, que refleja casi instantáneamente la $P_a\text{CO}_2$ arterial (el $\text{CO}_2$ cruza libremente la barrera hematoencefálica). Aportan `~70–80%` del impulso ventilatorio normal.
3. **Quimiorreceptores periféricos** (cuerpos carotídeos y aórticos): sensan **hipoxemia ($P_a\text{O}_2 < 60\text{ mmHg}$)**, acidosis metabólica ($\text{H}^+$) e hipercapnia rápida.
4. **Mecanorreceptores**: reflejo de estiramiento de **Hering–Breuer** (fibras vagales que inhiben la inspiración ante insuflación excesiva), receptores J yuxtacapilares (sensan congestión intersticial → taquipnea) y receptores de irritación (tos, broncoconstricción).

---

## 6. Intercambio Gaseoso Alveolocapilar y Transporte de Gases

1. **Ley de Difusión de Fick**:
   $$\dot{V}_{\text{gas}} = \frac{A \cdot D \cdot (P_1 - P_2)}{T}, \qquad D \propto \frac{\text{Solubilidad}}{\sqrt{\text{PM}}}$$
   El $\text{CO}_2$ difunde **~20 veces más rápido** que el $\text{O}_2$ por su solubilidad en agua mucho mayor. En reposo, la sangre capilar tarda `0.75 s` en cruzar el alvéolo y alcanza equilibrio de $\text{O}_2$ en apenas `0.25 s` (en ejercicio el tránsito cae a `0.25 s`, desenmascarando defectos de difusión como en fibrosis pulmonar!).
2. **Espectro $V/Q$**:
   * **Espacio muerto ($V/Q = \infty$)**: alvéolo ventilado sin perfusión (TEP, sobredistensión por PEEP) → aumenta $P_a\text{CO}_2$ y gradiente $P_{(a-et)}\text{CO}_2$.
   * **Shunt ($V/Q = 0$)**: alvéolo perfundido sin ventilación (SDRA, atelectasia, edema, neumonía) → **hipoxemia refractaria a $\text{FiO}_2$** (porque la sangre del shunt nunca ve el oxígeno alveolar; además, si $Q_s/Q_t > 40\%$, eleva $P_a\text{CO}_2$ y sobreestima el espacio muerto de Bohr–Enghoff).
   * **Vasoconstricción Pulmonar Hipóxica (HPV)**: mecanismo adaptativo único de la circulación pulmonar que contrae las arteriolas de alvéolos hipóxicos ($P_A\text{O}_2 < 60\text{ mmHg}$) para desviar la sangre hacia zonas bien ventiladas.
3. **Efectos Bohr y Haldane**:
   * **Efecto Bohr**: $\uparrow \text{H}^+$ ($\downarrow \text{pH}$), $\uparrow P\text{CO}_2$, $\uparrow T$ y $\uparrow 2,3\text{-DPG}$ desplazan la curva $\text{O}_2$-Hb a la derecha ($\uparrow P_{50}$), facilitando la descarga de $\text{O}_2$ en tejidos metabólicamente activos.
   * **Efecto Haldane**: la hemoglobina desoxigenada transporta mucho mejor $\text{CO}_2$ (como carbaminohemoglobina y amortiguador de $\text{H}^+$); en el pulmón, la oxigenación de la Hb ayuda a expulsar $\text{CO}_2$, pero administrar $\text{FiO}_2$ excesiva en un EPOC retenedor desplaza $\text{CO}_2$ de la Hb y suprime la HPV, empeorando la hipercapnia.


## 4.2 Fisiopatología de Entidades Clínicas y Combinaciones Estructurales

Partiendo de las leyes físicas de `docs/10_fisiologia_fisica_respiratoria.md`, este documento analiza cómo cada entidad patológica —y cada **combinación estructural mixta** reconocida científicamente— altera la mecánica, las presiones, la difusión, el intercambio $V/Q$ y la respuesta a la ventilación mecánica.

---

## 1. Entidades Estructurales Puras

### 1.1 EPOC (Enfisema + Bronquitis Crónica)
* **Cambio estructural**: destrucción proteolítica de la elastina y de los tabiques alveolares (enfisema) + inflamación, hipertrofia glandular y remodelado de vías pequeñas $< 2\text{ mm}$ (bronquitis crónica).
* **Consecuencia física directa**:
  1. **Pérdida del retroceso elástico ($E_L \downarrow\downarrow \Rightarrow C_L \uparrow\uparrow$, típicamente `80–120 mL/cmH₂O`)** y pérdida de la tracción radial sobre los bronquiolos.
  2. **Desplazamiento del EPP (Punto de Igual Presión)** hacia vías pequeñas sin cartílago → colapso espiratorio precoz (**limitación al flujo espiratorio, EFL**, comportamiento de resistor de Starling con $P_{\text{crit}}$ elevada) y $R_{\text{exp}} \gg R_{\text{insp}}$ (`20–35 cmH₂O·s/L`).
  3. **Constante de tiempo extrema**: $\tau = R \cdot C \approx 2.0\text{–}3.5\text{ s}$ (requiere `6–10 s` para vaciado pasivo completo!).
  4. **Hiperinsuflación dinámica y Auto-PEEP**: el siguiente ciclo inicia antes de vaciar el pulmón → volumen atrapado, $\text{CRF} \uparrow\uparrow$, aplanamiento del diafragma (pérdida de la zona de aposición y desventaja en la curva longitud–tensión).
* **Problemas clínicos identificados científicamente**:
  * Carga umbral inspiratoria (el paciente debe vencer la Auto-PEEP antes de generar flujo) → **esfuerzos inefectivos** y fatiga muscular.
  * **Colapso hemodinámico** por alta presión intratorácica comprimiendo el retorno venoso (caída de CO y MAP).
  * **Aumento del espacio muerto fisiológico** ($V_D/V_T$ `0.45–0.65`) y retención crónica de $\text{CO}_2$ con compensación renal ($\text{HCO}_3^-$ basal `28–34 mEq/L`).
  * **Hipercapnia inducida por $\text{O}_2$** si se titula $\text{SpO}_2 > 92\%$ (abolición de HPV + efecto Haldane + leve reducción del drive).
  * **Alcalosis metabólica poshipercápnica** si se normaliza bruscamente la $P_a\text{CO}_2$ a 40 mmHg en un retenedor crónico (bloquea el destete!).

### 1.2 Asma (Crisis Asmática Grave / *Status Asthmaticus*)
* **Cambio estructural**: broncoespasmo agudo del músculo liso bronquial, edema mucoso inflamatorio y tapones de moco tenaz; **parénquima alveolar preservado**.
* **Consecuencia física directa**:
  1. **Aumento extremo de $R_{\text{aw}}$** (`30–80 cmH₂O·s/L`, $R_{\text{exp}} > R_{\text{insp}}$) por la ley de Poiseuille ($r^{-4}$), mientras **$C_L$ permanece normal** (`40–65 mL/cmH₂O`).
  2. **Atrapamiento aéreo agudo y masivo**: $\tau$ salta a `1.5–3.0 s`; en ventilación controlada $P_{\text{pico}}$ se dispara (`50–80 cmH₂O`) con gran brecha $P_{\text{pico}} - P_{\text{plat}}$ (`> 20 cmH₂O`), pero **si hay hiperinsuflación severa, $P_{\text{plat}}$ también sube** por Auto-PEEP masiva.
  3. **A diferencia del EPOC**, la obstrucción es broncoespástica y **no responde a PEEP externa** (aplicar PEEP externa en asma pasiva suele sumarse a la presión alveolar y empeorar la hiperinsuflación y la hipotensión).
* **Problemas clínicos identificados**:
  * **Pulso paradójico** ($> 10\text{–}20\text{ mmHg}$) y **actividad eléctrica sin pulso (AESP)** por taponamiento funcional del corazón secundario a Auto-PEEP extrema (*desconexión de prueba 30–60 s* como maniobra salvavidas).
  * **Barotrauma / neumotórax a tensión** y **tórax silente** (flujo tan bajo que desaparecen las sibilancias).
  * **Acidosis respiratoria aguda** (una $P_a\text{CO}_2$ "normal" de 40 mmHg en un asmático taquipneico ya indica agotamiento inminente!).
  * **Espacio muerto negativo ($\text{EtCO}_2 > P_a\text{CO}_2$)** y capnograma en "aleta de tiburón" sin meseta (Cipulli 2026).

### 1.3 Fibrosis Pulmonar / Enfermedades Pulmonares Intersticiales (EPI / FPI)
* **Cambio estructural**: depósito progresivo de colágeno y matriz extracelular en el intersticio alveolar, engrosamiento de la membrana alveolocapilar, retracción arquitectural y bronquiectasias de tracción.
* **Consecuencia física directa**:
  1. **Pulmón extremadamente rígido**: $C_L \downarrow\downarrow\downarrow$ (`15–30 mL/cmH₂O`), elastancia $E_L \uparrow\uparrow\uparrow$, volúmenes pulmonares reducidos ($\text{CPT}\downarrow, \text{CVF}\downarrow, \text{CRF}\downarrow$) con relación $\text{VEF}_1/\text{CVF}$ normal o alta.
  2. **Constante de tiempo muy corta** ($\tau \approx 0.15\text{–}0.30\text{ s}$): vaciado rapidísimo, prácticamente sin Auto-PEEP, patrón espontáneo **rápido y superficial** (minimiza trabajo elástico).
  3. **Limitación a la difusión ($\text{DLCO}\downarrow\downarrow\downarrow$)**: al aumentar espesor $T$ en la ley de Fick, la sangre capilar no alcanza a saturarse cuando el tiempo de tránsito se acorta (desaturación severa al mínimo esfuerzo).
* **Problemas clínicos identificados**:
  * **Vulnerabilidad extrema al VILI y barotrauma (neumotórax/neumomediastino)**: los alvéolos sanos remanentes rodeados de tejido fibrótico rígido sufren *stress raisers* brutales; **en exacerbación aguda de FPI (AE-IPF), la ventilación mecánica invasiva tiene mortalidad hospitalaria > 70–85%** y el **PEEP alto suele ser perjudicial** (pulmón no reclutable: solo sobredistiende los pocos alvéolos abiertos, sube $\Delta P$ y empeora el espacio muerto y la HTP!).

### 1.4 SDRA (ARDS) — Concepto del *"Baby Lung"* (Gattinoni)
* **Cambio estructural**: daño alveolar difuso (DAD), edema inflamatorio rico en proteínas, **inactivación del surfactante** ($\uparrow\uparrow T$ superficial → colapso por Laplace), consolidación gravitacional dependiente y microtrombosis capilar.
* **Consecuencia física directa**:
  1. El parénquima aireado no es "rígido" en sí mismo, sino **pequeño** (*baby lung*: el volumen funcional equivale al de un niño de 5–6 años) → **$C_{\text{rs}}$ cae a `15–35 mL/cmH₂O`** proporcionalmente al tamaño del pulmón aireado remanente.
  2. **Shunt intrapulmonar masivo ($Q_s/Q_t = 20\text{–}50\%$)** → hipoxemia refractaria a $\text{FiO}_2$; **espacio muerto elevado ($V_D/V_T > 0.45\text{–}0.60$)** por trombosis microvascular y zonas sobredistendidas (predictor independiente de mortalidad).
  3. **Fenotipos de reclutabilidad (Gattinoni 2006)**: coexisten pacientes **reclutadores** (responden a PEEP y prono bajando shunt y $\Delta P$) y **no reclutadores** (PEEP alto solo sobredistiende, aumenta $V_D/V_T$ y deprime hemodinámica).
* **Problemas clínicos identificados**:
  * **Los 5 mecanismos de VILI**: *Volutrauma* (strain $\Delta V/\text{CRF}$ alto), *Barotrauma* (stress $P_L$ alto), *Atelectrauma* (apertura/cierre cíclico con cizallamiento), *Biotrauma* (liberación sistémica de citoquinas → falla multiorgánica), *Ergotrauma* (Poder Mecánico excesivo) y **P-SILI** (lesión autoinfligida por esfuerzo espontáneo vigoroso).

### 1.5 Restricción Extrapulmonar / Pared Torácica (Obesidad Mórbida, Hipertensión Intraabdominal, Cifoescoliosis, Derrame Pleural)
* **Cambio estructural**: parénquima pulmonar intrínsecamente normal, pero **pared torácica rígida o cargada** ($C_{\text{cw}} \downarrow\downarrow$ a `45–80 mL/cmH₂O`, $P_{\text{pl}} / P_{\text{es,ee}}$ elevada a `14–22 cmH₂O`).
* **Consecuencia física directa**:
  1. Al final de la espiración con PEEP convencional (`5 cmH₂O`), **$P_{L,\text{ee}} = \text{PEEP} - P_{\text{es,ee}}$ se vuelve negativa** (`5 - 16 = -11 cmH₂O`) → atelectasias bibasales persistentes, **cierre de vía aérea (AOP `8–15 cmH₂O`)**, caída marcada de la CRF y desaturación rápida en apnea.
  2. La **$P_{\text{plat}}$ medida en vía aérea aparece falsamente alarmante** (p. ej. `32 cmH₂O`), pero como gran parte se absorbe contra la pared torácica, la presión transpulmonar real ($P_L$) puede ser segura (`12–15 cmH₂O`)!
* **Problemas clínicos identificados**: subtitulación de PEEP si solo se mira $P_{\text{plat}}$ sin considerar $P_{\text{es}}$; riesgo de hipoxemia por cierre alveolar en supino; mayor transmisión de presión a la vena cava inferior.

### 1.6 Enfermedad Vascular Pulmonar (TEP Masivo / Hipertensión Pulmonar) y Falla de Bomba Neuromuscular
| Entidad | Alteración física clave | Problemas clínicos y ventilatorios críticos |
| :--- | :--- | :--- |
| **TEP / Hipertensión Pulmonar (HTP)** | Obstrucción vascular → **$V/Q = \infty$ (espacio muerto alveolar extremo)** + poscarga extrema del VD | Gran gradiente $P_{(a-et)}\text{CO}_2$, hipoxemia por bajo gasto/$S_{\bar{v}}\text{O}_2$ y shunt por foramen oval; **la presión positiva (PEEP alto / $P_{\text{media}}$ alta / reclutamiento) puede desencadenar colapso súbito del VD y paro cardíaco**! |
| **Enfermedad Neuromuscular** (SGB, Miastenia, ELA, ICUAW) | $C_L$ y $R_{\text{aw}}$ inicialmente normales; **falla de bomba ($P_{\text{mus}} \downarrow\downarrow$)** | Hipoventilación alveolar progresiva, tos ineficaz → microatelectasias secundarias ($\downarrow C_L$ tardía) y retención de secreciones; en modos espontáneos puros (CPAP/PSV) alto riesgo de fatiga o apnea. |

---

## 2. Combinaciones Estructurales Mixtas Reconocidas Científicamente (*Overlap & Multi-Hit*)

En la práctica clínica real y en la UCI, el paciente raramente tiene una sola patología pura. Las combinaciones estructurales más críticas y sus trampas fisiológicas son:

| Combinación / Síndrome | Interacción física de fuerzas opuestas | Trampa diagnóstica / fisiológica | Problemas y manejo específico |
| :--- | :--- | :--- | :--- |
| **1. CPFE** (*Combined Pulmonary Fibrosis and Emphysema*) | Enfisema en lóbulos superiores ($C\uparrow$, hiperinsuflación) + Fibrosis en bases ($C\downarrow$, retracción). **Las fuerzas elásticas opuestas se cancelan en la espirometría** | **Espirometría y volúmenes pulmonares casi normales** (`VEF₁/CVF` y `CPT` preservados), pero **$\text{DLCO}$ catastróficamente baja** (`< 30–40%`) | **Hipertensión pulmonar (Grupo 3 OMS) en 47–90%** y cáncer pulmonar en ~47%; hipoxemia severa; altísimo riesgo de barotrauma en bullas superiores si se sube PEEP/presión para reclutar bases fibróticas. |
| **2. ACO** (*Asthma–COPD Overlap*) | Obstrucción fija por remodelado/enfisema + hiperreactividad bronquial reversible severa | $R_{\text{aw}}$ muy alta + EFL con componente mixto (parcialmente reversible a broncodilatadores) | Crisis con atrapamiento extremo, Auto-PEEP rápida, alta variabilidad de mecánica ciclo a ciclo. |
| **3. SDRA + Obesidad / Hipertensión Intraabdominal** | Doble rigidez en serie: $C_L \downarrow\downarrow$ + $C_{\text{cw}} \downarrow\downarrow \Rightarrow C_{\text{rs}}$ muy baja + $P_{\text{es,ee}}$ muy alta (`15–22`) | $P_{\text{plat}} > 30$ incluso con $V_T$ de 6 mL/kg IBW; **si se baja PEEP para bajar $P_{\text{plat}}$, $P_{L,\text{ee}}$ se vuelve muy negativa y colapsa todo el pulmón** | Requiere calcular $V_T$ por **IBW (talla)** jamás por peso real, titular PEEP idealmente con **$P_{\text{es}}$ ($P_{L,\text{ee}} \ge 0\text{–}2$)** o posición prono (descarga el abdomen si se apoya bien). |
| **4. EPOC + SDRA o Neumonía Grave** | Choque de constantes de tiempo: regiones enfisematosas ($\tau > 2\text{ s}$, riesgo de Auto-PEEP y bullas) conviven con regiones consolidadas ($\tau \sim 0.3\text{ s}$, shunt) | Subir FR para compensar $V_T$ bajo (6 mL/kg) dispara **Auto-PEEP oculta**; subir PEEP para reclutar el SDRA sobredistiende el enfisema y colapsa el retorno venoso | Equilibrio delicado: $V_T$ `6 mL/kg`, flujo alto/onda cuadrada para maximizar $T_e$, tolerar hipercapnia permisiva moderada (`pH ≥ 7.25`), vigilar $\text{PEEP}_{\text{tot}}$ con pausa espiratoria. |
| **5. Fibrosis Pulmonar + Neumonía / SDRA (AE-IPF)** | Pulmón fibrótico rígido no reclutable + injuria alveolar aguda | Las zonas fibróticas no se abren jamás; toda la presión y volumen se concentra en pocos alvéolos sanos (*stress raisers* extremos) | Evitar PEEP agresivo y maniobras de reclutamiento; priorizar HFNC/VNI si es posible; si requiere VMI, $V_T$ muy bajo (`4–6 mL/kg`), PEEP bajo-moderado y mínimo $\Delta P$. |
| **6. EPOC + Obesidad (Síndrome de Solapamiento / SHO)** | Obstrucción + carga de pared torácica + hipoventilación central nocturna | $P_{\text{es,ee}}$ alta + Auto-PEEP + $\text{HCO}_3^-$ crónicamente elevado (`> 32`) + HTP/cor pulmonale | Extremadamente sensibles a sedantes y a $\text{FiO}_2$ alta; necesitan PEEP/EPAP suficiente para contrarrestar tanto la pared torácica como la Auto-PEEP. |
| **7. SDRA + Fístula Broncopleural / Neumotórax** | Baja compliance + fuga aérea continua de baja resistencia hacia el espacio pleural | Subir PEEP o $P_{\text{media}}$ **aumenta el flujo por la fístula**, impide su cierre, roba $V_T$ efectivo y perpetúa el colapso | Minimizar $P_{\text{media}}$, PEEP y $P_{\text{pico}}$ (modos ciclados por tiempo o ventilación pulmonar independiente); **contraindicación formal de APRV**. |

---

## 3. Tabla Maestra Comparativa de Perfiles Fisiopatológicos

| Entidad | $C_L$ | $C_{\text{cw}}$ | $R_{\text{aw}}$ | $\tau = R\cdot C$ | CRF | $V_D/V_T$ | Shunt | DLCO | Riesgo VILI / Hemodinámico dominante |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Normal** | Normal | Normal | Baja | `0.4–0.5 s` | Normal | `0.25–0.30` | `< 5%` | Normal | Mínimo con 6–8 mL/kg |
| **EPOC** | $\uparrow\uparrow$ | Normal | $\uparrow\uparrow$ ($R_{\text{exp}}\gg$) | **`2.0–3.5 s`** | $\uparrow\uparrow$ | $\uparrow\uparrow$ | Leve | $\downarrow$ | Auto-PEEP, hipotensión, esfuerzos inefectivos, bullas |
| **Asma grave** | Normal | Normal | **$\uparrow\uparrow\uparrow$** | **`1.5–3.0 s`** | $\uparrow\uparrow$ | $\uparrow$ | Moderado | Normal/$\uparrow$ | Auto-PEEP masiva, AESP, neumotórax |
| **Fibrosis (EPI)** | **$\downarrow\downarrow\downarrow$** | Normal | Normal/$\downarrow$ | **`0.15–0.3 s`** | $\downarrow\downarrow$ | $\uparrow$ | Leve-Mod | **$\downarrow\downarrow\downarrow$** | Barotrauma, *stress raisers*, daño por PEEP alto |
| **SDRA (Baby Lung)** | **$\downarrow\downarrow$** | Normal/$\downarrow$ | Leve $\uparrow$ | `0.25–0.45 s` | $\downarrow\downarrow$ | **$\uparrow\uparrow$** | **$\uparrow\uparrow\uparrow$** | $\downarrow\downarrow$ | Atelectrauma, volutrauma, biotrauma, P-SILI |
| **Obesidad / IAH** | Normal | **$\downarrow\downarrow$** | Leve $\uparrow$ | `0.4–0.6 s` | $\downarrow\downarrow$ | Normal/$\uparrow$ | Moderado | Normal | $P_{L,\text{ee}} < 0$, cierre vías (AOP), atelectasias |
| **CPFE (Mixto)** | Pseudonormal | Normal | Leve/Mod | Variable | Normal | $\uparrow\uparrow$ | Mod-Sev | **$\downarrow\downarrow\downarrow$** | **HTP severa (VD)** + barotrauma en bullas |
| **TEP Masivo** | Normal | Normal | Normal | `0.4 s` | Normal | **$\uparrow\uparrow\uparrow$** | Leve-Mod | $\downarrow$ | **Falla aguda de VD** con cualquier $P_{\text{media}}$ alta |


---

# PARTE V · Modo APRV y Estrategia TCAV™ en Profundidad

> Revisión sistemática íntegra del modo APRV (1987–2026), por qué se enseña partiendo desde Pulmón Sano → SDRA → APRV, origen Stock & Downs → Habashi TCAV™, riesgos reales, auditoría experimental en vivo de 5 simuladores externos y 31 corridas CSV.


## 5.1 Revisión Sistemática y Crítica del Modo APRV (1987–2026)

Esta revisión integra la física respiratoria (`docs/10`), la fisiopatología de las enfermedades estructurales (`docs/11`) y la evidencia científica publicada entre **1987 y 2026** (estudios fisiológicos, ensayos clínicos aleatorizados en adultos y pediatría, metaanálisis y consensos críticos) para responder con rigor: **qué es APRV, para qué fue creado, qué cambios busca producir, qué evidencia real tiene y qué estructuras o funciones puede dañar gravemente**.

---

## 1. Definición, Origen Histórico y Evolución (APRV Clásico vs. TCAV™)

* **Origen (Stock & Downs, *Crit Care Med* 1987)**: APRV fue creado originalmente para resolver un problema concreto en pacientes con lesión pulmonar aguda: **cómo mantener una presión media en vía aérea ($P_{\text{media}}$) alta y reclutamiento alveolar continuo sin imponer picos altos de presión inspiratoria ni anular la respiración espontánea del paciente**.
* **Definición mecánica**: En la taxonomía de Chatburn, APRV es un modo **`PC-IMVs,s`** (ventilación mandatoria intermitente controlada por presión con relación inversa extrema): funciona como una **CPAP continua a un nivel alto ($P_{\text{high}}$) durante el 80–95% del ciclo ($T_{\text{high}}$)**, interrumpida periódicamente por **liberaciones muy breves ($T_{\text{low}}$) hacia una presión baja ($P_{\text{low}}$)** para permitir el lavado de $\text{CO}_2$, mientras una válvula espiratoria activa permite al paciente **respirar espontáneamente en cualquier instante** sin restricción.
* **Las dos escuelas de programación (fuente clave de controversia en la literatura)**:
  1. **APRV "Clásico" o de tiempos fijos**: programa $P_{\text{low}} > 0$ o $T_{\text{low}}$ arbitrario (`0.6–1.5 s`) buscando un $V_T$ de liberación prefijado. Suele perder la estabilización alveolar o comportarse como un PC-IRV (ventilación controlada por presión con relación invertida) disfrazado.
  2. **Protocolo TCAV™ (*Time-Controlled Adaptive Ventilation*, Habashi 2005 / Nieman & Kollisch-Singule)**: establece $P_{\text{low}} = 0\text{ cmH}_2\text{O}$ (máximo gradiente de flujo de vaciado) y **personaliza $T_{\text{low}}$ mirando la curva de flujo espiratorio**, cortando la liberación cuando el flujo espiratorio cae al **75% del Flujo Espiratorio Pico (PEF)** (rango aceptado `50–75% PEF`, típicamente `0.30–0.60 s` en SDRA). Así usa la **constante de tiempo real del paciente** para generar **Auto-PEEP intencional y controlada** que impide el colapso alveolar.

---

## 2. Física Exacta de APRV: Los 4 Parámetros y Cómo Alteran el Pulmón

| Parámetro | Rango habitual (TCAV SDRA) | Efecto físico primario |
| :--- | :---: | :--- |
| **$P_{\text{high}}$** | `20 – 30 cmH₂O` (idealmente $\le P_{\text{plat}}$ previa) | Fija la presión de reclutamiento sostenido, el techo elástico pasivo y el determinante principal de $P_{\text{media}}$ y oxigenación |
| **$T_{\text{high}}$** | `4.0 – 6.0 s` (`85–92%` del ciclo) | Aprovecha el **comportamiento viscoelástico del pulmón**: unidades alveolares con tiempos lentos de apertura se reclutan progresivamente a lo largo de varios segundos |
| **$P_{\text{low}}$** | `0 cmH₂O` (TCAV) o `5 cmH₂O` (clásico) | Con `0 cmH₂O` maximiza el gradiente $(P_{\text{high}} - P_{\text{low}})$ acelerando el flujo de salida para lavar $\text{CO}_2$ en milisegundos; **no es la presión alveolar real** si $T_{\text{low}}$ es suficientemente corto |
| **$T_{\text{low}}$** | `0.30 – 0.60 s` (titulado a `50–75% PEF`) | **La perilla más crítica y peligrosa del modo**: controla cuánta **Auto-PEEP intencional** queda retenida (si es muy corto → hipoventilación/hipercapnia; si es muy largo → desreclutamiento brusco y $V_T$ masivo) |

```mermaid
flowchart TD
    A["Programación APRV\n(P_high alto · T_high 85-92% · T_low breve a 75% PEF)"] --> B["EFECTOS BUSCADOS (Teoría)"]
    A --> C["DAÑOS Y RIESGOS REALES (Fisiología Crítica)"]
    B --> B1["Reclutamiento tiempo-dependiente\n(↑ CRF, ↓ Shunt, ↑ PaO₂/FiO₂)"]
    B --> B2["Estabilidad alveolar (Auto-PEEP intencional)\n↓ Atelectrauma y micro-strain"]
    B --> B3["Respiración espontánea en P_high\n↑ Ventilación dorsal · ↓ Sedación/NMBA"]
    C --> C1["P-SILI y P_L oculta extrema\n(P_high + |P_mus| > 35–45 cmH₂O)"]
    C --> C2["Volutrauma (V_rel > 8–12 mL/kg)\ny Driving Pressure oculta"]
    C --> C3["Pendelluft oculto en pulmón heterogéneo\n(Yoshida / Brochard)"]
    C --> C4["Compromiso VD / Hipotensión (P_media alta)\ny ↑ PIC"]
    C --> C5["Catástrofe en EPOC/Asma (atrapamiento)\ny Fístula broncopleural"]
```

---

## 3. Qué Se Busca en Teoría (Beneficios Fisiológicos Propuestos)

1. **Reclutamiento y estabilidad del *"Baby Lung"* sin picos extremos**: al sostener $P_{\text{high}}$ durante `4–6 s`, alvéolos con tiempo de apertura lento se abren y, al cortar $T_{\text{low}}$ en el `75% PEF`, nunca llegan a vaciarse ni colapsarse del todo → reducción de *micro-strain* alveolar y dilatación ductal en modelos experimentales porcinos (Kollisch-Singule *et al.*, 2014–2015).
2. **Mejora consistente y rápida de la oxigenación ($P_a\text{O}_2/F_i\text{O}_2$)**: la alta $P_{\text{media}}$ sostenida disminuye el cortocircuito intrapulmonar ($Q_s/Q_t$) y homogeneiza la aireación.
3. **Preservación de la contracción diafragmática espontánea**:
   * La contracción de la porción posterior (dorsal) del diafragma redirige ventilación hacia las **zonas dependientes perfundidas**, mejorando el acoplamiento $V/Q$ (Putensen *et al.*, 2001).
   * La generación de presión pleural negativa durante la respiración espontánea ayuda a aspirar sangre hacia la aurícula derecha (**mejor retorno venoso y gasto cardíaco** que con ventilación mandatoria pasiva a igual $P_{\text{media}}$).
   * Menor requerimiento de sedación profunda y bloqueadores neuromusculares → menos atrofia diafragmática (VIDD) y delirio.

---

## 4. Revisión Sistemática de la Evidencia Clínica (1987 – 2026)

| Estudio / Metaanálisis | Población / Diseño | Hallazgos principales | Lectura crítica / Limitaciones |
| :--- | :--- | :--- | :--- |
| **Stock & Downs (1987)** | Experimental / inicial | Demostró factibilidad de mantener $P_{\text{media}}$ con presiones pico más bajas y respiración espontánea | Estudio fundacional fisiológico, sin desenlaces de mortalidad |
| **Putensen *et al.* (2001, *AJRCCM*)** | ECA adultos trauma (n=30) | Mejoría de $V/Q$, gasto cardíaco, días libres de ventilador y estancia UCI | Grupo control recibió ventilación controlada con parálisis prolongada (comparador hoy obsoleto) |
| **Zhou *et al.* (2017, *Intensive Care Med*)** | ECA unicéntrico adultos SDRA temprano (n=138) | **Más días libres de ventilador** (`19 vs. 2 días`), mejor $P/F$, mayor compliance, menor sedación y estancia UCI; tendencia a menor mortalidad UCI (`19.7% vs. 34.3%`) | Criticada por **Mireles-Cabodevila & Kacmarek (2018)**: unicéntrico, desbalances basales en comorbilidades/severidad, uso alto de sedación en el grupo control |
| **Lalgudi Ganesan *et al.* (2018, *AJRCCM*, PubMed 29641221)** | **ECA en SDRA pediátrico** (n=52, **detenido precozmente al 50%**) | **Aumento de mortalidad a 28 días con APRV: `53.8% vs. 26.9%`** (RR ajustado **`2.02`**, IC 95% `0.99–4.12`, `p = 0.05`) **a pesar de mejor oxigenación temprana y mayor respiración espontánea** | **Hito de seguridad crucial**: demuestra que mejorar $P/F$ con APRV puede **enmascarar lesión pulmonar severa** (altos $V_T$ y $P_L$ sin control estricto de $T_{\text{low}}$ / esfuerzo) |
| **Carsetti (2019) / Zhong (2020) / Sun (2021)** | Metaanálisis de ECA pequeños en adultos | Reportaron mejoría en oxigenación, días libres de ventilador y menor mortalidad hospitalaria en pools pequeños | Alta heterogeneidad estadística, dominados por el estudio unicéntrico de Zhou 2017; evidencia de baja a moderada certeza |
| **Metarregresión de Inconsistencia de Protocolos (2024, PubMed 38731219 / PMC11084500)** | Revisión sistemática y metarregresión en SDRA | Demostró que **no existe un estándar uniforme** de programación de APRV entre ensayos (`P_low`, `T_low` fijo vs. `%PEF`, límites de $V_T$), lo que explica resultados contradictorios | "APRV" en la literatura agrupa estrategias mecánicamente incompatibles |
| **Metaanálisis de Seguridad y Eficacia en SDRA (Abril 2026, PubMed 42033378)** | **Revisión sistemática y metaanálisis** (9 estudios, **n = 1,921 pacientes**) | APRV mejoró significativamente **$P_a\text{O}_2/F_i\text{O}_2$ en días 1 y 3**, redujo estancia en UCI, aumentó días libres de ventilador y redujo $P_{\text{plat}}$ en días 3 y 7; **PERO NO hubo diferencia significativa en mortalidad en UCI ni hospitalaria** | Confirma eficacia fisiológica y de oxigenación temprana, **sin evidencia definitiva de superioridad en supervivencia** frente a ventilación protectora convencional bien aplicada (ARDSNet + Prono) |

> [!IMPORTANT]
> **Conclusión de la evidencia (2026)**: Las guías internacionales (ESICM / ATS / PALICC-2) **NO recomiendan APRV como modo primario de rutina** sobre la ventilación protectora convencional (6 mL/kg IBW, $\Delta P < 15$, PEEP titulado y prono). Permanece como una **estrategia alternativa o de rescate en hipoxemia refractaria** que exige dominio fisiológico experto y monitorización estricta.

---

## 5. Qué Se Daña y Todos los Riesgos Potenciales de APRV (Análisis Crítico Detallado)

### 5.1 Presión Transpulmonar ($P_L$) Oculta y P-SILI (*Patient Self-Inflicted Lung Injury*) — El Riesgo #1
En APRV se promueve la respiración espontánea sobre un $P_{\text{high}}$ elevado (`24–30 cmH₂O`). Sin embargo, la fuerza que realmente desgarra el alvéolo no es $P_{\text{aw}}$ sino **$P_L = P_{\text{alv}} - P_{\text{pl}}$**:
* Si $P_{\text{high}} = 28\text{ cmH}_2\text{O}$ y un paciente con SDRA severo y gran sed de aire hace una inspiración vigorosa ($P_{\text{mus}} = 16\text{ cmH}_2\text{O}$, llevando $P_{\text{pl}}$ a `-12 cmH₂O`):
  $$P_L = 28 - (-12) = \mathbf{40\text{ cmH}_2\text{O}} \quad (\text{límite seguro } \le 20\text{–}25\text{ cmH}_2\text{O}!)$$
* **Trampa fatal**: el ventilador sigue mostrando una presión de vía aérea "plana y segura" de `28 cmH₂O`, **sin activar ninguna alarma de presión alta**, mientras los alvéolos sufren barotrauma/volutrauma severo y **edema pulmonar hidrostático por presión pleural negativa** (aumento de la presión transmural capilar → fuga vascular).

### 5.2 *Pendelluft* Oculto y Deformación Regional Extrema (Yoshida *et al.*, 2013)
En un pulmón heterogéneo con SDRA, un esfuerzo diafragmático intenso durante $P_{\text{high}}$ genera una caída de $P_{\text{pl}}$ mucho más pronunciada en las regiones dorsales dependientes. Eso provoca un **trasvase interno de gas (*pendelluft*)** desde las zonas ventrales ya hiperinsufladas hacia las dorsales colapsadas, generando **estiramiento regional masivo (*strain* local equivalente a un $V_T > 12\text{–}15\text{ mL/kg}$)** aunque el volumen corriente global medido en la tráquea parezca normal!

### 5.3 Volutrauma por Volúmenes de Liberación ($V_{\text{rel}}$) Incontrolados y $\Delta P$ Oculta
* En APRV el volumen corriente **no es una variable controlada**: depende de la caída $(P_{\text{high}} - P_{\text{alv,end-low}})$ y de $C_{\text{rs}}$.
* Si la compliance del paciente mejora (p. ej. al reclutar) o $T_{\text{low}}$ es un poco largo, el volumen de liberación salta silenciosamente a **`8–12+ mL/kg IBW`**, generando **volutrauma clásico** (como ocurrió en nuestro experimento de SMV Vento donde APRV generó `VT = 1,120 mL` y **Poder Mecánico `31.35 J/min`**!).
* Además, calcular la **Driving Pressure real** ($\Delta P = P_{\text{plat}} - \text{PEEP}_{\text{tot}}$) en APRV es complejo porque $P_{\text{low}}$ **no es** $\text{PEEP}_{\text{tot}}$: exige realizar una maniobra de oclusión al final de $T_{\text{low}}$ (sin esfuerzo espontáneo) para conocer $\text{PEEP}_{\text{tot}}$ real.

### 5.4 Atelectrauma y Cizallamiento Cíclico por $T_{\text{low}}$ Mal Titulado
Si $T_{\text{low}}$ se deja demasiado largo (`End flow < 50% PEF`) con $P_{\text{low}} = 0\text{ cmH}_2\text{O}$:
* La presión alveolar cae bruscamente hasta casi cero en cada liberación → **colapso alveolar masivo repetitivo** seguido de reapertura súbita a `28 cmH₂O`. Esto produce **atelectrauma más violento** que la ventilación convencional con PEEP adecuado.

### 5.5 Hiperinsuflación Catastrófica en Enfermedades Obstructivas (EPOC, Asma, ACO)
En EPOC ($\tau \approx 2.5\text{ s}$) o Asma ($\tau \approx 1.5\text{–}3.0\text{ s}$):
* Un $T_{\text{low}}$ corto (`0.4–0.6 s`) impide la salida del aire → **hiperinsuflación masiva progresiva, retención extrema de $\text{CO}_2$ (acidosis respiratoria severa), barotrauma en bullas y colapso hemodinámico**.
* Intentar alargar $T_{\text{low}}$ convierte el modo en una PCV lenta e ineficiente. **APRV está formalmente contraindicado en patología obstructiva grave.**

### 5.6 Compromiso Hemodinámico y Falla Aguda del Ventrículo Derecho (*Cor Pulmonale*)
* La $P_{\text{media}}$ en APRV suele ser `18–26 cmH₂O` (sostenida ~90% del tiempo).
* Si el paciente está **sedado/paralizado** (sin la "bomba" negativa espontánea), hipovolémico, con **TEP**, **Hipertensión Pulmonar** o **CPFE**, esa presión intratorácica constante:
  1. Comprime la vena cava superior/inferior → **$\downarrow\downarrow$ precarga (retorno venoso) → caída de CO y MAP**.
  2. Comprime los capilares intraalveolares (expande Zona 1 de West) → **$\uparrow\uparrow$ resistencia vascular pulmonar (poscarga del VD)** → dilatación del VD, desplazamiento septal hacia el VI y shock obstructivo.

### 5.7 Aumento de la Presión Intracraneal (PIC)
La alta $P_{\text{media}}$ sostenida dificulta el retorno venoso yugular y la tendencia a hipercapnia permisiva produce vasodilatación cerebral → **riesgo de herniación en TEC grave, hemorragia intracraneal o edema cerebral**.

### 5.8 Empeoramiento de Barotrauma y Fístula Broncopleural
Mantener `24–30 cmH₂O` durante el 90% del ciclo impide el sellado de cualquier fuga pleural (fístula broncopleural, neumotórax persistente) y somete a bullas enfisematosas o zonas de fibrosis (CPFE/EPI) a estrés continuo.

### 5.9 Asincronía de Liberación y "Falsa Seguridad Cosmética"
* Si la liberación programada a $P_{\text{low}}$ coincide con el pico de una inspiración espontánea del paciente, la presión se desploma mientras intenta inhalar (**asincronía severa / disnea extrema**).
* **Sesgo de la oxigenación cosmética**: al ver subir $\text{SpO}_2$ de 86% a 96% tras pasar a APRV, el equipo puede relajarse y **retrasar terapias con beneficio demostrado en mortalidad** (decúbito prono precoz o derivación a ECMO), mientras progresa el volutrauma o el P-SILI (exactamente la advertencia que dejó el ECA pediátrico de Lalgudi Ganesan 2018).

---

## 6. Matriz de Decisión Clínica: APRV frente a Cada Entidad Estructural (`docs/11`)

| Entidad estructural | Perfil de riesgo en APRV | Veredicto clínico | Justificación fisiológica |
| :--- | :---: | :---: | :--- |
| **SDRA moderado–severo reclutable (temprano)** | Moderado (vigilar $V_{\text{rel}}$ y $P_{\text{mus}}$) | **Alternativa / Rescate** *(solo con protocolo TCAV estricto)* | Pulmón homogéneamente reclutable responde a alta $P_{\text{media}}$ y estabilidad de $T_{\text{low}}$ al 75% PEF; requiere control estricto de $P_{\text{mus}}$ |
| **SDRA + Obesidad / Hipertensión Abdominal** | Moderado | **Considerable con vigilancia $P_{\text{es}}$** | La alta $P_{\text{media}}$ vence $P_{\text{es,ee}}$ elevada y recluta bases colapsadas, pero vigilar retorno venoso abdominal |
| **EPOC / Asma / ACO (Obstructivo)** | **Crítico** | **CONTRAINDICADO** | $\tau$ larga + $T_{\text{low}}$ breve = atrapamiento extremo, hipercapnia severa y shock por Auto-PEEP |
| **Fibrosis Pulmonar (FPI / EPI) y CPFE** | **Muy Alto** | **CONTRAINDICADO** | Pulmón no reclutable + HTP (47–90% en CPFE) + bullas → barotrauma y falla aguda de VD |
| **TEP Masivo / Hipertensión Pulmonar / Falla VD** | **Crítico** | **CONTRAINDICADO** | Alta $P_{\text{media}}$ dispara poscarga del VD y precipita paro obstructivo |
| **Fístula Broncopleural / Neumotórax no resuelto** | **Crítico** | **CONTRAINDICADO** | Presión alta sostenida 90% del ciclo perpetúa fuga aérea masiva |
| **TEC Grave / Hipertensión Endocraneana** | **Crítico** | **CONTRAINDICADO** | Eleva PIC por congestión venosa yugular e hipercapnia |
| **SDRA con Drive Inspiratorio Excesivo no controlable** | **Muy Alto (P-SILI)** | **EVITAR / Suspender** | Riesgo oculto de $P_L > 35\text{ cmH}_2\text{O}$ y *pendelluft* severo |

---

## 7. Checklist de Seguridad al Pie de Cama (Si se Aplica APRV / TCAV)

1. **Programar $T_{\text{low}}$ por flujo, nunca a ciegas**: mantener flujo teleespiratorio entre **`50–75%` del PEF** (en nuestro simulador v2.0 está monitorizado en tiempo real en el panel APRV).
2. **Vigilar el volumen de liberación ($V_{\text{rel}}$)**: mantener idealmente **`≤ 6–8 mL/kg IBW`** (si sube $> 8\text{ mL/kg}$, bajar $P_{\text{high}}$ o acortar $T_{\text{low}}$).
3. **Controlar el esfuerzo espontáneo**: buscar que la ventilación espontánea represente **`10–30%` de la $\dot{V}_E$ total**, evitando esfuerzos vigorosos (vigilar $P_{0.1}$, $\Delta P_{\text{occ}}$ o $P_{\text{es}}$ para impedir P-SILI).
4. **Vigilar hemodinámica (MAP, lactato, ecocardiografía del VD)** tras cada aumento de $P_{\text{high}}$ o $T_{\text{high}}$.
5. **No sustituir el decúbito prono ni retrasar ECMO** solo por una mejoría transitoria de la $\text{SpO}_2$.
6. **Criterio de destete ("Drop & Stretch")**: reducir progresivamente $P_{\text{high}}$ (de 2 en 2 cmH₂O) y alargar $T_{\text{high}}$ (de 0.5–1 s) hasta alcanzar $P_{\text{high}} \approx 12\text{–}14\text{ cmH}_2\text{O}$ y $T_{\text{high}} \ge 10\text{–}12\text{ s}$, momento en que se pasa a CPAP/PSV.

---

## 8. Referencias Científicas Clave
- Stock MC, Downs JB, Frolicher DA. *Airway pressure release ventilation.* Crit Care Med. 1987;15(5):462–466.
- Putensen C *et al.* *Long-term effects of spontaneous breathing during ventilatory support in patients with acute lung injury.* Am J Respir Crit Care Med. 2001;164(1):43–49.
- Habashi NM. *Other approaches to open-lung ventilation: airway pressure release ventilation.* Crit Care Med. 2005;33(3 Suppl):S228–S240.
- Yoshida T *et al.* *Spontaneous effort causes occult pendelluft during mechanical ventilation.* Am J Respir Crit Care Med. 2013;188(12):1420–1427.
- Kollisch-Singule M *et al.* *Mechanical breath profile of airway pressure release ventilation: the effect on alveolar recruitment and microstrain.* JAMA Surg. 2014;149(11):1138–1145.
- Mireles-Cabodevila E, Kacmarek RM. *Should airway pressure release ventilation be the primary mode in ARDS?* Respir Care. 2016;61(6):761–773.
- Zhou Y *et al.* *Early application of airway pressure release ventilation may reduce the duration of mechanical ventilation in ARDS.* Intensive Care Med. 2017;43(11):1648–1659.
- Lalgudi Ganesan S *et al.* *Airway pressure release ventilation in pediatric ARDS: a randomized controlled trial.* Am J Respir Crit Care Med. 2018;198(9):1199–1207 (PubMed 29641221).
- Nieman GF *et al.* *Myths and misconceptions of airway pressure release ventilation.* Front Physiol. 2022;13:928562 (PMC9358044).
- *Inconsistent methods used to set airway pressure release ventilation in ARDS: a systematic review and meta-regression analysis.* Crit Care Med / PMC11084500 (May 2024, PubMed 38731219).
- *Safety, Efficacy, and Clinical Outcomes of APRV in ARDS: A Systematic Review and Meta-Analysis.* (April 2026, PubMed 42033378; 9 studies, n=1,921).
- *Expert recommendations for setting and adjusting airway pressure release ventilation.* Front Med. 2026 (doi:10.3389/fmed.2026.1741129).


## 5.2 Auditoría Experimental en Vivo de 5 Simuladores Externos de APRV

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


## 5.3 Dataset Completo: 31 Corridas Empíricas de APRV en Vivo


### Tabla Completa de 31 Corridas APRV (data/experimentos_aprv_externos.csv)

| simulator | combo | patient_condition | phigh_cmh2o | plow_cmh2o | thigh_s | tlow_s | psv_cmh2o | fio2_pct | rr_rel_min | ppeak_cmh2o | pplat_cmh2o | pmean_cmh2o | auto_peep_or_peeptot | vrel_or_vte_ml | ve_lmin | pef_pct | pl_max_cmh2o | pendelluft_pct | mp_jmin | paco2_mmhg | ph | spo2_pct | map_mmhg | notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RTMaven | A_Baseline | Normal passive C50 R10 | 25 | 0 | 4.5 | 0.50 | 0 | 40 | 12.0 | 25.5 |  | 23.0 | 4.0 | 623 | 7.5 | 46 | 18.0 | 0 |  |  |  |  | 0 | PEEPtot 4; End flow 44-48% PEF |
| RTMaven | B_High_Phigh | Normal passive C50 R10 | 32 | 0 | 4.5 | 0.50 | 0 | 40 | 12.0 | 33.0 |  | 29.3 | 4.0 | 730 | 6.2 | 40 | 25.1 | 0 |  |  |  |  | 0 | Higher Pmean and Vrel; PLmax 25.1 |
| RTMaven | C_Short_Tlow | Normal passive C50 R10 | 25 | 0 | 4.5 | 0.30 | 0 | 40 | 12.5 | 25.0 |  | 23.8 | 5.0 | 429 | 7.1 | 64 | 17.2 | 0 |  |  |  |  | 0 | TCAV target zone 64% PEF; smaller Vrel |
| RTMaven | D_Long_Tlow | Normal passive C50 R10 | 25 | 0 | 4.5 | 1.10 | 0 | 40 | 10.7 | 26.0 |  | 20.6 | 1.0 | 964 | 9.6 | 19 | 20.5 | 0 |  |  |  |  | 0 | Loss of Auto-PEEP; 19% PEF; huge Vrel 964 mL |
| RTMaven | E1_High_Plow | Normal passive C50 R10 | 25 | 6 | 4.5 | 0.50 | 0 | 40 | 12.0 | 25.0 |  | 23.4 | 9.0 | 472 | 9.2 | 48 | 16.8 | 0 |  |  |  |  | 0 | Lower delta-P reduces PEF 107->81 and Vrel |
| RTMaven | E2_Short_Thigh | Normal passive C50 R10 | 25 | 0 | 3.0 | 0.50 | 0 | 40 | 17.1 | 26.0 |  | 22.1 | 4.0 | 599 | 5.5 | 45 | 16.0 | 0 |  |  |  |  | 0 | Higher release rate 17.1/min |
| RTMaven | F1_ARDS_Effort | ARDS Mod C25 R12 + Pmus 15 RR20 | 25 | 0 | 4.5 | 0.50 | 0 | 40 | 12.0 | 26.0 |  | 23.2 | 2.0 | 425 | 8.2 | 49 | 33.4 | 2 |  |  |  |  | 0 | Hidden PLmax 33.4 (P-SILI); MV spont 37-44%; Pendelluft 2% VT |
| RTMaven | F2_COPD_Effort | COPD C60 R22 EFL + Pmus 15 RR20 | 25 | 0 | 4.5 | 0.50 | 0 | 40 | 12.0 | 26.5 |  | 23.3 | 4.0 | 200 | 6.0 | 84 | 29.5 | 6 |  |  |  |  | 0 | Severe air trapping 79-89% PEF; Pendelluft 6% VT; Vrel collapsed to 200 mL |
| SMV_Vento | A_Baseline | Normal C50 R5 Pmus 8 | 25 | 5 | 4.0 | 1.00 | 8 |  | 12.0 | 34.8 | 32.6 |  | 0.5 | 820 |  |  | 27.6 |  | 31.35 |  |  |  |  | Baseline APRV; Spont MV buggy 57.6 L/min |
| SMV_Vento | B_High_Phigh | Normal C50 R5 Pmus 8 | 32 | 5 | 4.0 | 1.00 | 8 |  | 12.0 | 41.8 | 39.6 |  | 0.7 | 1107 |  |  | 34.6 |  | 44.95 |  |  |  |  | Mechanical Power surges +43% |
| SMV_Vento | C_Short_Tlow | Normal C50 R5 Pmus 8 | 25 | 5 | 4.0 | 0.30 | 8 |  | 14.0 | 34.8 | 32.6 |  | 9.0 | 820 |  |  | 27.6 |  | 36.45 |  |  |  |  | Auto-PEEP surges to 9.0 but Vrel stays 820 (bug) |
| SMV_Vento | D_Long_Tlow | Normal C50 R5 Pmus 8 | 25 | 5 | 4.0 | 1.20 | 8 |  | 12.0 | 34.8 | 32.6 |  | 0.2 | 820 |  |  | 27.6 |  | 30.14 |  |  |  |  | Auto-PEEP drops to 0.2 but Vrel stays 820 (bug) |
| SMV_Vento | E1a_Zero_Plow | Normal C50 R5 Pmus 8 | 25 | 0 | 4.0 | 1.00 | 8 |  | 12.0 | 39.8 | 37.6 |  | 0.6 | 1025 |  |  | 32.6 |  | 42.37 |  |  |  |  | Paradoxical Paw rise 34.8->39.8 when Plow drops 5->0 (bug) |
| SMV_Vento | E1b_High_Plow | Normal C50 R5 Pmus 8 | 25 | 8 | 4.0 | 1.00 | 8 |  | 12.0 | 31.8 | 29.6 |  | 0.5 | 697 |  |  | 24.6 |  | 25.44 |  |  |  |  | Smaller release volume and lower power |
| SMV_Vento | E2a_Short_Thigh | Normal C50 R5 Pmus 8 | 25 | 5 | 2.5 | 1.00 | 8 |  | 17.0 | 34.8 | 32.6 |  | 0.5 | 820 |  |  | 27.6 |  | 44.78 |  |  |  |  | Higher release frequency raises MP to 44.78 J/min |
| SMV_Vento | E2b_Long_Thigh | Normal C50 R5 Pmus 8 | 25 | 5 | 6.0 | 1.00 | 8 |  | 9.0 | 34.8 | 32.6 |  | 0.5 | 820 |  |  | 27.6 |  | 22.39 |  |  |  |  | Lower release frequency lowers MP to 22.39 J/min |
| SMV_Vento | E3_PSV_Zero | Normal C50 R5 Pmus 8 | 25 | 5 | 4.0 | 1.00 | 0 |  | 12.0 | 32.4 | 30.2 |  | 0.5 | 820 |  |  | 25.2 |  | 26.58 |  |  |  |  | PSV=0 reduces Vt 1120->1000 and MP 31.35->26.58 |
| SMV_Vento | F1a_ARDS | ARDS C25 R12 Pmus 8 | 25 | 5 | 4.0 | 1.00 | 8 |  | 12.0 | 41.8 | 32.6 |  | 1.3 | 410 |  |  | 27.6 |  | 17.98 |  |  |  |  | Low compliance halves release volume to 410 mL |
| SMV_Vento | F1b_ARDS_HighEffort | ARDS C25 R12 Pmus 15 | 25 | 5 | 4.0 | 1.00 | 8 |  | 12.0 | 43.9 | 37.1 |  | 1.4 | 410 |  |  | 32.1 |  | 19.48 |  |  |  |  | Strong Pmus raises PL 27.6->32.1 |
| SMV_Vento | F2_COPD_HighEffort | COPD C70 R20 Pmus 15 | 25 | 5 | 4.0 | 1.00 | 8 |  | 12.0 | 51.9 | 37.1 |  | 23.0 | 1148 |  |  | 32.1 |  | 55.28 |  |  |  |  | Massive Auto-PEEP 23.0 and MP 55.28; Spont MV buggy 151.2 L/min |
| VentEducation | T1_Baseline | Normal post-op C60 R8 passive | 28 | 5 | 4.5 | 0.60 | 0 | 40 | 12.0 | 28.0 | 21.0 | 25.0 | 0.0 | 987 | 11.6 |  |  |  |  | 21 | 7.55 | 100 | 79 | High VT alarm (15 mL/kg); respiratory alkalosis |
| VentEducation | T1b_RateCheck | Normal post-op Rate=6 test | 28 | 5 | 4.5 | 0.60 | 0 | 40 | 12.0 | 28.0 | 21.0 | 25.0 | 0.0 | 987 | 11.6 |  |  |  |  | 21 | 7.55 | 100 | 79 | Rate knob is inert in APRV |
| VentEducation | T2_High_Phigh | Normal post-op C60 R8 passive | 35 | 5 | 4.5 | 0.60 | 0 | 40 | 12.0 | 35.0 | 26.0 | 31.0 | 0.0 | 1288 | 15.1 |  |  |  |  | 18 | 7.57 | 100 | 75 | High Pmean 31 drops MAP 79->75; High VT and High MV alarms |
| VentEducation | T5_Zero_Plow | Normal post-op C60 R8 passive | 28 | 0 | 4.5 | 0.60 | 0 | 40 | 12.0 | 28.0 | 20.0 | 25.0 | 0.0 | 1202 | 14.1 |  |  |  |  | 18 | 7.58 | 100 | 79 | Plow=0 increases VTe 987->1202 and drops PaCO2 21->18 |
| VentEducation | T3A_Short_Tlow | Normal post-op C60 R8 passive | 28 | 5 | 4.5 | 0.35 | 0 | 40 | 13.0 | 28.0 | 17.0 | 26.0 | 0.0 | 717 | 9.5 |  |  |  |  | 25 | 7.53 | 100 | 78 | Short Tlow lowers VTe 987->717 and raises PaCO2 21->25 (iPEEP stays 0.0) |
| VentEducation | T3B_Long_Tlow | Normal post-op C60 R8 passive | 28 | 5 | 4.5 | 1.10 | 0 | 40 | 11.0 | 28.0 | 26.0 | 23.0 | 0.0 | 1243 | 14.1 |  |  |  |  | 18 | 7.57 | 100 | 80 | Long Tlow lowers Pmean 25->23 and increases VTe to 1243 mL |
| VentEducation | T4A_Short_Thigh | Normal post-op C60 R8 passive | 28 | 5 | 3.0 | 0.60 | 0 | 40 | 14.0 | 28.0 | 21.0 | 24.0 | 0.0 | 986 | 14.0 |  |  |  |  | 20 | 7.54 | 100 | 80 | More releases/min raises MVe 11.6->14.0 |
| VentEducation | T4B_Long_Thigh | Normal post-op C60 R8 passive | 28 | 5 | 6.0 | 0.60 | 0 | 40 | 9.0 | 28.0 | 21.0 | 26.0 | 0.0 | 987 | 9.0 |  |  |  |  | 27 | 7.50 | 100 | 79 | Fewer releases/min drops MVe to 9.0 and raises PaCO2 21->27 |
| VentEducation | T6A_ARDS_Passive | ARDS C28 R10 Qs32 Vd40 passive | 28 | 5 | 4.5 | 0.60 | 0 | 80 | 12.0 | 28.0 | 25.0 | 25.0 | 0.1 | 570 | 6.7 |  |  |  |  | 47 | 7.34 | 100 | 70 | Stiff lung lowers VTe to 570 mL; PaO2 346; MAP 70 |
| VentEducation | T6B_ARDS_Spont | ARDS C28 R10 + Spont RR18 Pmus8 | 28 | 5 | 4.5 | 0.60 | 0 | 80 | 12.0 | 28.0 | 26.0 | 25.0 | 0.1 | 588 | 6.9 |  |  |  |  | 46 | 7.36 | 100 | 70 | Bug: Spont volume inflates VTi 571->877 causing false 33% Leak (290 mL) |
| VentEducation | T7_COPD_Severe | COPD C75 R22 Vd45 Trap75 Spont22 | 28 | 5 | 4.5 | 0.60 | 0 | 40 | 12.0 | 28.0 | 29.0 | 25.0 | 21.3 | 209 | 2.5 |  |  |  |  | 110 | 6.90 | 99 | 66 | Catastrophic Auto-PEEP 21.3; VTe 209 mL; PaCO2 110; pH 6.90; MAP 66 |


---

# PARTE VI · Hoja de Ruta Fase 2 e Integración en Tu Futura Página Web

> Plan accionable para llevar el ecosistema al siguiente nivel (limpieza de duplicados, farmacología UCI paralela, aviso docente) y códigos listos para pegar o incrustar los 4 simuladores en tu futura web.


## 6.1 Hoja de Ruta Fase 2 (Mejoras Priorizadas)


| Prioridad | Hito de Fase 2 | Impacto Directo |
| --- | --- | --- |
| **P1 (5 min)** | Convertir `simulator/index.html` en redirección limpia hacia `../` y actualizar `README.md`. | Elimina 100% la duplicidad de código espejo y alinea la portada del repo. |
| **P2 (10 min)** | Agregar pie de página discreto con aviso educativo (*"Uso exclusivamente docente, no cálculo clínico real"*) en los 4 simuladores. | Resguardo ético y docente antes de compartir con becados o incrustar en tu web. |
| **P3 (Fase 2)** | Implementar módulo de **Farmacología UCI paralela** (Noradrenalina/Vasopresina, Opioides/Fentanilo, Sedantes, BNM) en `pb980/` y `aprv/`. | Permite enseñar cómo los fármacos alteran `MAP`, *drive* respiratorio (`Pmus`/`P-SILI`) y retorno venoso. |
| **P4 (Fase 2)** | Extraer visor de Gasometría (`vm-abg.js`) y popovers (`vm-popovers.js`) a `assets/`. | Unifica mantenimiento si el proyecto supera los 4 simuladores. |
| **P5 (Web)** | Conectar las 4 URLs canónicas (tarjetas o `<iframe>`) en tu nueva página web o subdominio `sim.tudominio.cl`. | Pone el laboratorio completo en producción bajo tu marca docente. |



## 6.2 Códigos Listos para Pegar en Tu Futura Página Web (Tarjetas + Iframe)


### HTML listo para pegar: Portada de 4 Tarjetas + Simulador Incrustado (<iframe>)

```html
<!-- OPCIÓN 1: GRILLA DE 4 TARJETAS (COPIAR Y PEGAR EN TU WEB) -->
<section style="max-width:1040px;margin:2rem auto;font-family:sans-serif;color:#111418;">
  <h2 style="margin-bottom:0.4rem;color:#2C7A5B;">Simuladores Interactivos de Ventilación Mecánica</h2>
  <p style="margin-top:0;color:#4B5563;">Ruta docente progresiva · Funciona en PC y celular.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;">
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/pb980/" target="_blank" rel="noopener"
       style="padding:16px;border:2px solid #2C7A5B;border-radius:16px;background:#FBF8F3;text-decoration:none;color:inherit;">
      <strong style="color:#2C7A5B;">1 · Beca PB-980 / Hamilton</strong>
      <p style="font-size:13px;color:#4B5563;">Reclutamiento PEEP automático, sobredistensión y paradoja FR→CO₂.</p>
    </a>
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-basico/" target="_blank" rel="noopener"
       style="padding:16px;border:2px solid #2C7A5B;border-radius:16px;background:#FBF8F3;text-decoration:none;color:inherit;">
      <strong style="color:#2C7A5B;">2 · APRV Paso a Paso (5 Pasos)</strong>
      <p style="font-size:13px;color:#4B5563;">Pulmón Sano → SDRA → APRV, origen, 4 perillas, corte 75% y peligros.</p>
    </a>
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/aprv/" target="_blank" rel="noopener"
       style="padding:16px;border:2px solid #C78B28;border-radius:16px;background:#FBF8F3;text-decoration:none;color:inherit;">
      <strong style="color:#A66F17;">3 · APRV / TCAV™ Avanzado</strong>
      <p style="font-size:13px;color:#4B5563;">PIA/Ptp, POCUS VD, DO₂, SDRA focal y Drop &amp; Stretch.</p>
    </a>
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/" target="_blank" rel="noopener"
       style="padding:16px;border:2px solid #C78B28;border-radius:16px;background:#FBF8F3;text-decoration:none;color:inherit;">
      <strong style="color:#A66F17;">4 · Laboratorio 6 Modos</strong>
      <p style="font-size:13px;color:#4B5563;">VCV, PCV, PRVC, PSV, CPAP, APRV, Davenport y Poder Mecánico.</p>
    </a>
  </div>
  <p style="font-size:12px;color:#6B7280;margin-top:12px;">
    Aviso docente: Herramientas exclusivamente educativas de fisiología; no sustituyen juicio clínico ni se usan en pacientes reales.
  </p>
</section>

<!-- OPCIÓN 2: INCRUSTAR UN SIMULADOR EN VIVO CON IFRAME -->
<div style="border:2px solid #D5CAB8;border-radius:18px;overflow:hidden;background:#F3EDE4;">
  <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 14px;background:#FBF8F3;border-bottom:1px solid #D5CAB8;font-family:sans-serif;font-size:13px;">
    <strong>APRV Paso a Paso · Simulador Interactivo</strong>
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-basico/" target="_blank" rel="noopener" style="color:#2C7A5B;font-weight:700;text-decoration:none;">Abrir pantalla completa ↗</a>
  </div>
  <iframe src="https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-basico/"
          title="APRV Paso a Paso" style="width:100%;height:86vh;border:0;display:block;" loading="lazy"></iframe>
</div>
```


---

# PARTE VII · Estética, Dirección de Arte, Identidad Visual y Galería

> El proceso de diseño que nos sacó de la estética oscura estándar para consolidar 5 estilos propios, 6 arquitecturas de controles interactivos y pulmones en Acuarela Botánica + Malla de Mead.


## 7.1 Identidad Visual Consolidada (5 Estilos + 6 Controles)


### Los 5 Estilos del Estudio Total (`assets/vm-design-system.css`)
1. **★ Lino & Jade (Defecto):** Fondo `#F3EDE4`, Tarjeta `#FBF8F3`, Jade `#2C7A5B`, Ocre `#C78B28`, Terracota `#CF5637`, Flat Bold `2.2px`, tipografía `Fraunces` + `Barlow` + `IBM Plex Mono`, tinta `#111418`, Pill-Card (`26px`/`16px`/`999px`).
2. **Pergamino & Jade:** Fondo cálido `#F6EFE0` + textura *Grain*, títulos `Outfit`, formas orgánicas `18px`.
3. **Noche Cálida & Menta:** Nocturno cálido `#171612` con acento menta `#48B88C`.
4. **Grafito & Tinta (Cómic SoR4):** Acero grafito `#28303B` / `#43505E` con amarillo `#F6C84C`, cian `#54E3E0`, coral `#EF685A`, `Barlow Condensed Italic` y sombras sólidas `4px 4px 0 #0D1014`.
5. **Grafito Boceto (Claro):** Papel boceto `#ECE5D6` con tinta `#1C1E22` de alto contraste.

### Las 6 Arquitecturas de Controles (`assets/vm-controls-engine.js`)
**Barra Táctil Directa** *(defecto)* · **Dial Braun** · **Botonera Rápida** · **Arco 180° Cockpit** · **Píldoras 1-Toque** · **Mix Grafito (Cómic)**.



## 7.2 Galería Visual de Referencias de Arte (Imágenes Reales)


![Figura 1 · Inspiración cálida orgánica (semilla de 'Lino & Jade', 'Pergamino & Jade' y pulmones Acuarela Botánica).](../libro/img/fig1_lino_acuarela.jpg)
*Figura 1 · Inspiración cálida orgánica (semilla de 'Lino & Jade', 'Pergamino & Jade' y pulmones Acuarela Botánica).*


![Figura 2 · Inspiración tinta y grafito expresivo (semilla de 'Grafito & Tinta Cómic', 'Grafito Boceto' y control Mix Grafito).](../libro/img/fig2_grafito_tinta.jpg)
*Figura 2 · Inspiración tinta y grafito expresivo (semilla de 'Grafito & Tinta Cómic', 'Grafito Boceto' y control Mix Grafito).*


![Figura 3 · Referencia editorial de jerarquía y contraste tipográfico (Fraunces + Barlow + IBM Plex Mono).](../libro/img/fig3_editorial_contraste.jpg)
*Figura 3 · Referencia editorial de jerarquía y contraste tipográfico (Fraunces + Barlow + IBM Plex Mono).*


![Figura 4 · Estudio anatómico del núcleo torácico (pulmón, árbol bronquial, corazón y diafragma).](../libro/img/fig4_torax_anatomia.jpg)
*Figura 4 · Estudio anatómico del núcleo torácico (pulmón, árbol bronquial, corazón y diafragma).*


---

# PARTE VIII · Glosario Completo de Siglas en Ventilación Mecánica y APRV

> Diccionario íntegro de todas las siglas mecánicas, gasométricas, hemodinámicas y de APRV/TCAV™.


## 8.1 Glosario Exhaustivo de Siglas y Términos

Guía de referencia rápida con todas las siglas utilizadas en los simuladores, la taxonomía internacional de Chatburn (2025–2026), la fisiología respiratoria y el modo APRV / TCAV™.

---

## 1. Presiones y Mecánica Pulmonar

| Sigla | Nombre completo | Significado práctico |
| :--- | :--- | :--- |
| **Paw** | *Airway Pressure* (Presión en vía aérea) | Presión medida por el ventilador en la entrada del tubo endotraqueal. |
| **Ppico / PIP** | Presión Pico Inspiratoria | Presión máxima alcanzada durante la inspiración (suma resistencia + elasticidad + PEEP). |
| **Pplat** | Presión Meseta (*Plateau*) | Presión alveolar estática al final de una pausa sin flujo. Refleja la distensión real (`≤ 30 cmH₂O`). |
| **Pmedia / Pmean** | Presión Media de Vía Aérea | Promedio de presión en todo el ciclo; gobierna la oxigenación y la compresión hemodinámica. |
| **PEEP** | *Positive End-Expiratory Pressure* | Presión positiva mantenida al final de la espiración para evitar colapso alveolar. |
| **Auto-PEEP / iPEEP** | PEEP Intrínseca | Presión por aire atrapado cuando el tiempo espiratorio no basta para vaciar el pulmón. |
| **PEEPtot** | PEEP Total | `PEEP externa + Auto-PEEP`. |
| **ΔP / DP** | *Driving Pressure* (Presión de conducción) | `Pplat − PEEPtot` (o `VT / CRS`). Presión cíclica que estira el pulmón (objetivo `< 15 cmH₂O`). |
| **Pes** | Presión Esofágica | Estimador clínico (mediante balón esofágico) de la **presión pleural (`Ppl`)**. |
| **PL** | Presión Transpulmonar | `Palv − Ppl` (`Paw − Pes`). Única presión real que estira el parénquima pulmonar (riesgo de lesión si `> 25 cmH₂O`). |
| **Pmus** | Presión Muscular | Presión negativa (succión) generada por el diafragma y músculos inspiratorios del paciente. |
| **ΔPga** | Presión Gástrica (delta) | Aumento de presión abdominal durante la espiración activa. |
| **CRS / Cst** | Complianza del Sistema Respiratorio | Distensibilidad total de pulmón + caja torácica (`VT / ΔP`, normal `60–100 mL/cmH₂O`). |
| **CL** | Complianza Pulmonar | Distensibilidad exclusiva del tejido pulmonar (cae en SDRA y fibrosis). |
| **Ccw** | Complianza de la Pared Torácica | Distensibilidad del tórax y abdomen (cae en obesidad severa, ascitis, HIA). |
| **Raw / Rinsp / Rexp** | Resistencia de Vía Aérea (insp. / esp.) | Fricción al paso del aire (`(Ppico − Pplat) / Flujo`, normal `5–10 cmH₂O/L/s`). |
| **τ (Tau)** | Constante de Tiempo | `R × C` (en segundos). Tiempo en vaciar 63% del volumen; se requieren `3τ` para vaciar el 95%. |
| **EFL** | *Expiratory Flow Limitation* | Limitación al flujo espiratorio por colapso dinámico de la vía aérea (clásico en EPOC). |
| **LIP / UIP** | *Lower / Upper Inflection Point* | Puntos de inflexión inferior (reclutamiento) y superior (sobredistensión) en la curva P–V. |
| **AOP** | *Airway Opening Pressure* | Presión mínima necesaria para abrir vías aéreas cerradas al inicio de la inspiración. |
| **R/I** | *Recruitment-to-Inflation Ratio* | Índice de reclutabilidad alveolar (`> 0.5` indica pulmón reclutable con PEEP). |
| **MP** | *Mechanical Power* (Poder Mecánico) | Energía total transferida al pulmón por minuto (`J/min`; umbral protector `< 17 J/min`). |
| **WOB** | *Work of Breathing* | Trabajo respiratorio realizado por el paciente o el ventilador. |

---

## 2. Volúmenes, Flujos y Tiempos

| Sigla | Nombre completo | Significado práctico |
| :--- | :--- | :--- |
| **VT / VTi / VTe** | *Tidal Volume* (inspirado / espirado) | Volumen de aire de cada respiración (protector: `4–6 mL/kg IBW`). |
| **Vrel** | Volumen de Liberación (*Release Volume*) | Volumen de gas exhalado durante la liberación breve (`T-low`) en APRV. |
| **VE (V̇E)** | Ventilación Minuto | Aire total movilizado por minuto (`VT × FR`, en `L/min`). |
| **VA (V̇A)** | Ventilación Alveolar | Ventilación efectiva que sí intercambia `CO₂`: `VE × (1 − VD/VT)`. |
| **VD** | *Dead Space* (Espacio Muerto) | Aire que ocupa vías aéreas o alvéolos sin perfusión y **no elimina CO₂**. |
| **VD/VT** | Fracción de Espacio Muerto | Proporción de cada ciclo que no participa en intercambio gaseoso (normal `~0.30`; SDRA grave `> 0.60`). |
| **FR / RR** | Frecuencia Respiratoria | Ciclos respiratorios por minuto. |
| **Ti / Te / I:E** | Tiempo Inspiratorio / Espiratorio / Relación | Duración de cada fase del ciclo respiratorio. |
| **PEF / PEFR** | *Peak Expiratory Flow* | Flujo espiratorio pico (velocidad máxima inicial al exhalar). |
| **CRF / FRC** | Capacidad Residual Funcional | Volumen de aire que permanece en el pulmón al final de una espiración normal. |
| **IBW / PBW** | *Ideal / Predicted Body Weight* | Peso corporal predicho según estatura y sexo (fórmula de Devine). |

---

## 3. Intercambio Gaseoso, Hemodinamia y Monitoreo

| Sigla | Nombre completo | Significado práctico |
| :--- | :--- | :--- |
| **FiO₂** | Fracción Inspirada de Oxígeno | Porcentaje de oxígeno entregado (`21%` a `100%`). |
| **PaO₂ / PAO₂** | Presión arterial / alveolar de Oxígeno | Oxígeno disuelto en sangre arterial vs gas alveolar (`mmHg`). |
| **PaCO₂** | Presión arterial de Dióxido de Carbono | Marcador directo de ventilación alveolar (normal `35–45 mmHg`). |
| **SpO₂ / SaO₂** | Saturación de Oxígeno | Porcentaje de hemoglobina saturada con oxígeno. |
| **Sv̄O₂** | Saturación Venosa Mixta | Oxígeno en sangre venosa que retorna al corazón derecho; refleja gasto cardíaco y extracción. |
| **P/F (PaFi)** | Relación `PaO₂ / FiO₂` | Severidad de hipoxemia (`< 300` leve, `< 200` moderado, `< 100` grave). |
| **Qs/Qt** | Fracción de *Shunt* | Porcentaje de sangre que atraviesa alvéolos colapsados sin oxigenarse. |
| **V/Q** | Relación Ventilación / Perfusión | Balance entre aire alveolar y flujo sanguíneo capilar. |
| **V̇CO₂** | Producción de `CO₂` | Producción metabólica de `CO₂` (`mL/min`). |
| **EtCO₂** | *End-Tidal CO₂* | `CO₂` al final de la espiración; un gradiente amplio `PaCO₂ − EtCO₂` delata aumento de `VD/VT`. |
| **HPV** | Vasoconstricción Pulmonar Hipóxica | Vasoconstricción compensatoria en zonas mal ventiladas. |
| **MAP / PAM** | Presión Arterial Media | Presión de perfusión sistémica (meta habitual `≥ 65 mmHg`). |
| **CO / GC** | *Cardiac Output* (Gasto Cardíaco) | Volumen de sangre bombeado por minuto (`L/min`). |
| **RV / VD** | *Right Ventricle* (Ventrículo Derecho) | Cámara cardíaca sensible a aumentos bruscos de `Pmean` y poscarga pulmonar. |
| **ICP / PIC** | Presión Intracraneal | Presión dentro de la bóveda craneana. |
| **TET / ETT** | Tubo Endotraqueal | Tubo de vía aérea invasiva. |
| **EIT** | Tomografía por Impedancia Eléctrica | Imagen funcional en vivo de la distribución regional del aire (ventral vs dorsal). |
| **ROX** | Índice ROX | `(SpO₂ / FiO₂) / FR`, usado en cánula nasal de alto flujo. |

---

## 4. APRV, Protocolo TCAV™ y Daño Pulmonar

| Sigla | Nombre completo | Significado práctico |
| :--- | :--- | :--- |
| **APRV** | *Airway Pressure Release Ventilation* | Presión alta sostenida (`P-high`) casi todo el ciclo con liberaciones breves (`T-low`) y respiración espontánea libre. |
| **TCAV™** | *Time-Controlled Adaptive Ventilation* | Protocolo de Habashi que ajusta `T-low` para cortar la espiración exactamente al **50–75% del PEF**. |
| **P-high / P-low** | Presión Alta / Presión Baja | Niveles superior e inferior de presión en APRV (`P-low = 0` en TCAV). |
| **T-high / T-low** | Tiempo Alto / Tiempo Bajo | Duración de la fase alta (`4–6 s`, 85–90% del ciclo) y de la liberación (`0.3–0.6 s`). |
| **% PEF** | Porcentaje del PEF al cierre de `T-low` | Meta TCAV `50–75%`; `< 50%` favorece colapso/atelectrauma; `> 75%` produce atrapamiento e hipercapnia. |
| **VILI** | *Ventilator-Induced Lung Injury* | Lesión pulmonar inducida por la ventilación mecánica. |
| **P-SILI** | *Patient Self-Inflicted Lung Injury* | Lesión autoinfligida por esfuerzo inspiratorio intenso (`Pmus` alta → `PL` extrema oculta). |
| **Pendelluft** | Aire en péndulo intratorácico | Gas alveolar rico en `CO₂` que se desplaza de zona ventral a dorsal por la carina sin aire fresco nuevo. |
| **BPF / FBP** | Fístula Broncopleural | Fuga directa de aire del parénquima pulmonar a la pleura. |

---

## 5. Modos Ventilatorios y Taxonomía de Chatburn (2025–2026)

| Sigla | Nombre completo | Significado práctico |
| :--- | :--- | :--- |
| **VCV / VC-CMV** | Ventilación Controlada por Volumen | Controla volumen y flujo; la presión depende del pulmón. |
| **PCV / PC-CMV** | Ventilación Controlada por Presión | Controla presión y tiempo inspiratorio; el volumen depende del pulmón. |
| **A/C** | Asisto-Controlado | Todos los ciclos (por tiempo o por paciente) son mandatorios completos. |
| **PRVC** | *Pressure-Regulated Volume Control* | Presión control con autoajuste ciclo a ciclo para mantener `VT` (`PC-CMVa`). |
| **SIMV** | Ventilación Mandatoria Intermitente Sincronizada | Alterna ciclos mandatorios con espontáneos. |
| **PSV** | Ventilación con Presión de Soporte | 100% espontáneo con presión de ayuda fija (`PC-CSVs`). |
| **CPAP** | Presión Positiva Continua | Presión basal fija sin ayuda inspiratoria adicional. |
| **BIPAP / Bilevel** | Presión Positiva Bifásica | Dos niveles de presión (`IPAP` / `EPAP`), muy común en VNI. |
| **PAV / PAV+** | Ventilación Asistida Proporcional | Asistencia proporcional al esfuerzo instantáneo (`PC-CSVr`). |
| **NAVA / EAdi** | Asistencia Ajustada Neuralmente | Usa señal eléctrica diafragmática (`EAdi`) para disparar, asistir y ciclar (`PC-CSVr`). |
| **ASV** | *Adaptive Support Ventilation* | Lazo cerrado que optimiza `VT` y `FR` según ecuación de Otis (`PC-IMVoi,oi`). |
| **HFOV** | Ventilación Oscilatoria de Alta Frecuencia | Oscilaciones de `3–12 Hz` alrededor de una `Pmean` fija. |
| **VNI / NIV** | Ventilación No Invasiva | Interfaz por mascarilla o *helmet*, sin intubación. |
| **VAPS** | Presión de Soporte con Volumen Asegurado | VNI bifásica adaptativa con objetivo de volumen. |
| **TAG** | *Taxonomic Attribute Grouping* | Clasificación científica estándar de Chatburn: Control (`VC`/`PC`) + Secuencia (`CMV`/`IMV(1–5)`/`CSV`) + Focalización (`s` set-point, `d` dual, `r` servo, `b` biovariable, `a` adaptive, `o` optimal, `i` intelligent). |
| **PVI / PVD** | Interacción / Discordancia Paciente–Ventilador | Sincronía o asincronía en disparo, inspiración, ciclado o espiración. |

---

## 6. Patologías y Síndromes Combinados

| Sigla | Nombre completo | Significado práctico |
| :--- | :--- | :--- |
| **SDRA / ARDS** | Síndrome de Distrés Respiratorio Agudo | Edema inflamatorio heterogéneo con colapso dorsal y *Baby Lung*. |
| **EPOC / COPD** | Enfermedad Pulmonar Obstructiva Crónica | Obstrucción crónica + enfisema con gran hiperinsuflación y Auto-PEEP. |
| **FPI / IPF** | Fibrosis Pulmonar Idiopática | Rigidez parenquimatosa extrema y no reclutable. |
| **AE-FPI** | Exacerbación Aguda de FPI | Daño alveolar difuso sobre pulmón fibrótico previo. |
| **CPFE** | Fibrosis Pulmonar y Enfisema Combinados | Enfisema apical + fibrosis basal. |
| **ACO** | *Asthma–COPD Overlap* | Solapamiento clínico y mecánico de asma y EPOC. |
| **HIA / IAH** | Hipertensión Intraabdominal | Aumento de presión abdominal que rigidiza la caja torácica (`↓ Ccw`). |
| **SHO / OHS** | Síndrome de Hipoventilación por Obesidad | Obesidad severa + hipercapnia crónica + atelectasias basales. |
| **EAP** | Edema Agudo de Pulmón | Congestión alveolar cardiogénica. |
| **TEP / PE** | Tromboembolismo Pulmonar | Obstrucción vascular pulmonar → aumento brusco de `VD/VT` y sobrecarga de VD. |
| **HTP / PH** | Hipertensión Pulmonar | Presión elevada en arteria pulmonar. |
| **PVE / SBT** | Prueba de Ventilación Espontánea | Evaluación previa a la extubación. |


---

# PARTE IX · CÓDIGO FUENTE ÍNTEGRO · Los 10 Archivos Completos del Ecosistema (11,240 Líneas Sin Recortes)

> Todo el código fuente real de los 4 simuladores clínicos, el motor de diseño, el motor de controles, los datasets y el script compilador — 100% íntegro, sin recortes, con botón "Copiar archivo" individual y botón global "Ocultar código" en la barra lateral para lectura o impresión PDF.


## 9.1 assets/vm-design-system.css (434 líneas)

_Sistema de Diseño Compartido — 5 Estilos Visuales del Estudio Total (Lino & Jade, Pergamino, Noche Cálida, Grafito Cómic, Grafito Boceto)_

```css
/* =============================================================================
   VM DESIGN SYSTEM — 5 Curated Visual Styles from Estudio Total
   1. ★ Lino & Jade (Default — Francisco's final recipe: Flat/Bold, Fraunces+Barlow+IBM, Pill-Card 26px)
   2. Pergamino & Jade (Warm parchment grain, Outfit+Jakarta+IBM, Organic 18px)
   3. Noche Cálida & Menta (Restful dark warm night for ICU shifts)
   4. Grafito & Tinta (Cómic SoR4 riveted steel, gold+cyan+coral, bold ink shadow)
   5. Grafito Boceto (Claro) (Warm sketchbook paper + bold ink comic lines)
   ============================================================================= */

:root,
html[data-vm-style="linen_jade"] {
  --background: #f3ede4 !important;
  --card: #fbf8f3 !important;
  --content: #e9e0d3 !important;
  --canvas-bg: #f7f3eb !important;
  --border: #cfc2af !important;
  --card-border: #cfc2af !important;
  --line-hi: #877a68;
  --foreground: #111418 !important;
  --muted-foreground: #4b5563 !important;
  --primary: #2c7a5b !important;
  --primary-foreground: #fffcf4 !important;
  --accent-2: #3b8ea5;
  --success: #2c7a5b !important;
  --warning: #c78b28 !important;
  --error: #cf5637 !important;
  --chart-1: #2c7a5b !important;
  --chart-2: #3b8ea5 !important;
  --chart-3: #c78b28 !important;
  --chart-4: #cf5637 !important;
  --chart-5: #6c4668 !important;
  --chart-6: #2a7f78 !important;
  --venous: #3b6e8c !important;
  --arterial: #cf5637 !important;

  --vm-f-disp: 'Fraunces', Georgia, serif;
  --vm-f-ui: 'Barlow', system-ui, sans-serif;
  --vm-f-mono: 'IBM Plex Mono', ui-monospace, monospace;
  --vm-r-card: 26px;
  --vm-r-btn: 16px;
  --vm-r-pill: 999px;
  --vm-bw: 2.2px;
  --vm-sh: 0 10px 28px rgba(60, 48, 32, 0.08);
  --vm-bevel: inset 0 1px 0 rgba(255, 255, 255, 0.85), 0 2px 6px rgba(60, 48, 32, 0.06);
  --vm-bg-img: none;
  --vm-bg-sz: auto;
}

/* 2. PERGAMINO & JADE (Warm Paper Grain + Outfit + Organic 18px) */
html[data-vm-style="parchment_jade"] {
  --background: #f6efe0 !important;
  --card: #fffcf4 !important;
  --content: #efe5d0 !important;
  --canvas-bg: #faf4e6 !important;
  --border: #d6c5a5 !important;
  --card-border: #d6c5a5 !important;
  --line-hi: #8c7553;
  --foreground: #2b2419 !important;
  --muted-foreground: #6c5e47 !important;
  --primary: #2c7a5b !important;
  --primary-foreground: #fffcf4 !important;
  --accent-2: #3b8ea5;
  --success: #2c7a5b !important;
  --warning: #c78b28 !important;
  --error: #cf5637 !important;
  --chart-1: #2c7a5b !important;
  --chart-2: #3b8ea5 !important;
  --chart-3: #c78b28 !important;
  --chart-4: #cf5637 !important;
  --chart-5: #6c4668 !important;
  --chart-6: #2a7f78 !important;
  --venous: #3b6e8c !important;
  --arterial: #cf5637 !important;

  --vm-f-disp: 'Outfit', system-ui, sans-serif;
  --vm-f-ui: 'Barlow', system-ui, sans-serif;
  --vm-r-card: 18px;
  --vm-r-btn: 11px;
  --vm-bw: 1.5px;
  --vm-sh: 0 8px 24px rgba(84, 63, 32, 0.08);
  --vm-bg-img: radial-gradient(rgba(128, 110, 80, 0.09) 1px, transparent 0);
  --vm-bg-sz: 16px 16px;
}

/* 3. NOCHE CÁLIDA & MENTA (Night mode) */
html.light,
html[data-vm-style="warm_night"] {
  --background: #171612 !important;
  --card: #211f1a !important;
  --content: #2b2821 !important;
  --canvas-bg: #13120f !important;
  --border: #433d31 !important;
  --card-border: #433d31 !important;
  --line-hi: #6e6451;
  --foreground: #ffffff !important;
  --muted-foreground: #a6b2c2 !important;
  --primary: #48b88c !important;
  --primary-foreground: #0f1713 !important;
  --accent-2: #52b2cf;
  --success: #48b88c !important;
  --warning: #d9a44b !important;
  --error: #e05c4d !important;
  --chart-1: #48b88c !important;
  --chart-2: #52b2cf !important;
  --chart-3: #d9a44b !important;
  --chart-4: #e05c4d !important;
  --chart-5: #b88fd4 !important;
  --chart-6: #3bc4b6 !important;
  --venous: #5b89b8 !important;
  --arterial: #e05c4d !important;

  --vm-f-disp: 'Fraunces', Georgia, serif;
  --vm-r-card: 22px;
  --vm-r-btn: 14px;
  --vm-bw: 1.8px;
  --vm-sh: 0 10px 28px rgba(0, 0, 0, 0.36);
  --vm-bevel: inset 0 1px 0 rgba(255, 248, 230, 0.07), 0 4px 12px rgba(0, 0, 0, 0.30);
  --vm-bg-img: radial-gradient(rgba(214, 197, 165, 0.055) 1px, transparent 0);
  --vm-bg-sz: 18px 18px;
}

/* 4. GRAFITO & TINTA (CÓMIC SoR4 — Riveted Steel + Gold/Cyan/Coral + Hard Ink Shadow) */
html[data-vm-style="grafito_comic"] {
  --background: #28303b !important;
  --card: #43505e !important;
  --content: #323c48 !important;
  --canvas-bg: #1a1d2b !important;
  --border: #0d1014 !important;
  --card-border: #0d1014 !important;
  --line-hi: #0d1014;
  --foreground: #f8fafc !important;
  --muted-foreground: #c4d0de !important;
  --primary: #f6c84c !important;
  --primary-foreground: #0d1014 !important;
  --accent-2: #54e3e0;
  --success: #54e3e0 !important;
  --warning: #f6a43c !important;
  --error: #ef685a !important;
  --chart-1: #f6c84c !important;
  --chart-2: #54e3e0 !important;
  --chart-3: #f6a43c !important;
  --chart-4: #ef685a !important;
  --chart-5: #b89bf2 !important;
  --chart-6: #54e3e0 !important;
  --venous: #5f86c4 !important;
  --arterial: #ef685a !important;

  --vm-f-disp: 'Barlow Condensed', system-ui, sans-serif;
  --vm-f-ui: 'Barlow', system-ui, sans-serif;
  --vm-r-card: 10px;
  --vm-r-btn: 8px;
  --vm-bw: 2.5px;
  --vm-sh: 4px 4px 0 #0d1014;
  --vm-bevel: inset 0 2px 0 rgba(255, 255, 255, 0.14), 3px 3px 0 #0d1014;
  --vm-bg-img: repeating-linear-gradient(135deg, rgba(13, 16, 20, 0.16) 0 2px, transparent 2px 12px);
  --vm-bg-sz: auto;
}

/* 5. GRAFITO BOCETO (CLARO — Sketchbook Paper + Bold Ink Comic Lines) */
html[data-vm-style="grafito_boceto"] {
  --background: #ece5d6 !important;
  --card: #f7f2e7 !important;
  --content: #e2d8c5 !important;
  --canvas-bg: #f4eee0 !important;
  --border: #1c1e22 !important;
  --card-border: #1c1e22 !important;
  --line-hi: #1c1e22;
  --foreground: #111418 !important;
  --muted-foreground: #4a5058 !important;
  --primary: #1e526b !important;
  --primary-foreground: #fffcf4 !important;
  --accent-2: #2c7a5b;
  --success: #2c7a5b !important;
  --warning: #c2801f !important;
  --error: #c74a34 !important;
  --chart-1: #1e526b !important;
  --chart-2: #2c7a5b !important;
  --chart-3: #c2801f !important;
  --chart-4: #c74a34 !important;
  --chart-5: #6c4668 !important;
  --chart-6: #266b85 !important;
  --venous: #3b6e8c !important;
  --arterial: #c74a34 !important;

  --vm-f-disp: 'Barlow Condensed', system-ui, sans-serif;
  --vm-f-ui: 'Barlow', system-ui, sans-serif;
  --vm-r-card: 10px;
  --vm-r-btn: 8px;
  --vm-bw: 2.4px;
  --vm-sh: 4px 4px 0 #1c1e22;
  --vm-bevel: inset 0 1px 0 rgba(255, 255, 255, 0.85), 2px 2px 0 #1c1e22;
  --vm-bg-img: radial-gradient(rgba(28, 30, 34, 0.08) 1px, transparent 0);
  --vm-bg-sz: 16px 16px;
}

/* Hamilton subtle accent nuance on light themes */
html.skin-hamilton:not(.light):not([data-vm-style="grafito_comic"]) {
  --primary: #246e68 !important;
  --chart-1: #246e68 !important;
  --chart-2: #2e8a72 !important;
}
html.light.skin-hamilton:not([data-vm-style="grafito_comic"]) {
  --primary: #3bc4b6 !important;
  --chart-1: #3bc4b6 !important;
}

/* Comic-Grafito header highlight */
html[data-vm-style="grafito_comic"] h1,
html[data-vm-style="grafito_comic"] header strong {
  text-transform: uppercase;
  font-style: italic;
  letter-spacing: 0.04em;
  text-shadow: 2px 2px 0 #0d1014;
}

/* BASE TYPOGRAPHY, SURFACE & GEOMETRY */
html {
  font-size: 16px;
  scrollbar-gutter: stable;
}

body {
  background-color: var(--background) !important;
  background-image: var(--vm-bg-img) !important;
  background-size: var(--vm-bg-sz) !important;
  color: var(--foreground) !important;
  font-family: var(--vm-f-ui) !important;
  font-weight: 500;
  transition: background-color 0.2s ease, color 0.2s ease;
}

h1, h2, h3, h4, header strong, .step-title {
  font-family: var(--vm-f-disp) !important;
  letter-spacing: -0.015em;
  font-weight: 700;
}

.font-mono, code, kbd, .vm-num {
  font-family: var(--vm-f-mono) !important;
  font-variant-numeric: tabular-nums;
}

header, main section, aside, .card, .panel, [class*="rounded-xl"], [class*="rounded-2xl"] {
  border-radius: var(--vm-r-card) !important;
}

[class*="bg-[var(--card)]"] {
  box-shadow: var(--vm-sh);
  border-width: var(--vm-bw) !important;
}

button, select, input:not([type="range"]), .seg-btn, .tab-btn, .pill-btn {
  border-radius: var(--vm-r-btn);
  font-family: var(--vm-f-ui);
  font-weight: 600;
}

canvas {
  border-radius: 16px;
}

#tip-pop, .tip-pop, [role="dialog"] > div {
  border-radius: var(--vm-r-card) !important;
  border-width: var(--vm-bw) !important;
  box-shadow: 0 18px 42px rgba(17, 20, 24, 0.20) !important;
}

/* =============================================================================
   HEADER STYLE (5 THEMES) + CONTROL (6 TYPES) SWITCHER PILLS
   ============================================================================= */
.vm-ctrl-picker {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 9px;
  border-radius: var(--vm-r-pill);
  border: var(--vm-bw) solid var(--border);
  background: var(--content);
  color: var(--foreground);
  font-size: 0.73rem;
  font-weight: 700;
}

.vm-ctrl-picker select {
  background: transparent;
  color: var(--primary);
  border: none;
  outline: none;
  font-family: var(--vm-f-ui);
  font-size: 0.73rem;
  font-weight: 700;
  cursor: pointer;
  padding: 2px 2px;
}

.vm-ctrl-picker select option {
  background: var(--card);
  color: var(--foreground);
}

/* =============================================================================
   6 REDESIGNED INTERACTIVE CONTROLS (DEFAULT: BARRA TÁCTIL DIRECTA)
   ============================================================================= */
input[type="range"].vm-range-hidden {
  position: absolute !important;
  width: 1px !important;
  height: 1px !important;
  padding: 0 !important;
  margin: -1px !important;
  overflow: hidden !important;
  clip: rect(0, 0, 0, 0) !important;
  white-space: nowrap !important;
  border: 0 !important;
  pointer-events: none !important;
}

.vm-ctrl-host {
  margin-top: 5px;
  width: 100%;
  user-select: none;
}

.vm-st-btn {
  width: 28px;
  height: 26px;
  border-radius: 10px !important;
  border: var(--vm-bw) solid var(--border);
  background: var(--card);
  color: var(--foreground);
  font-family: var(--vm-f-mono);
  font-size: 0.88rem;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.12s, color 0.12s, transform 0.08s;
  flex-shrink: 0;
}
.vm-st-btn:hover { border-color: var(--primary); color: var(--primary); }
.vm-st-btn:active { transform: scale(0.94); }

/* 1. BARRA TÁCTIL DIRECTA (DEFAULT) */
.vm-fillbar-row { display: flex; align-items: center; gap: 5px; }
.vm-fillbar {
  position: relative; flex: 1; height: 30px; border-radius: 14px;
  border: var(--vm-bw) solid var(--border); background: var(--card);
  cursor: ew-resize; touch-action: none; overflow: hidden;
}
.vm-fillbar:hover { border-color: var(--primary); }
.vm-fillbar-in {
  position: absolute; left: 0; top: 0; bottom: 0;
  background: var(--primary); opacity: 0.28; border-right: 3px solid var(--primary);
  pointer-events: none; transition: width 0.05s ease;
}
.vm-fillbar-txt {
  position: relative; z-index: 2; height: 100%; padding: 0 10px;
  display: flex; align-items: center; justify-content: space-between;
  font-family: var(--vm-f-mono); font-size: 0.71rem; font-weight: 700;
  color: var(--foreground); pointer-events: none;
}
.vm-fillbar-txt .vm-fb-center { color: var(--primary); font-size: 0.78rem; }

/* 2. DIAL BRAUN */
.vm-braun {
  display: flex; align-items: center; gap: 8px; padding: 5px 8px;
  border-radius: 16px; background: var(--content); border: var(--vm-bw) solid var(--border);
}
.vm-braun-svg { position: relative; width: 54px; height: 54px; flex-shrink: 0; cursor: ns-resize; touch-action: none; }
.vm-braun-svg svg { width: 100%; height: 100%; display: block; }
.vm-braun-center {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  font-family: var(--vm-f-mono); font-size: 0.72rem; font-weight: 700; color: var(--primary); pointer-events: none;
}
.vm-braun-side { flex: 1; min-width: 0; display: flex; align-items: center; justify-content: space-between; gap: 4px; }
.vm-braun-hint { font-family: var(--vm-f-mono); font-size: 0.64rem; color: var(--muted-foreground); white-space: nowrap; }
.vm-step-pair { display: inline-flex; gap: 4px; align-items: center; }

/* 3. BOTONERA RÁPIDA */
.vm-keypad { display: flex; flex-direction: column; gap: 4px; }
.vm-keypad-top { display: flex; align-items: center; justify-content: space-between; gap: 5px; }
.vm-keypad-val {
  flex: 1; text-align: center; font-family: var(--vm-f-mono); font-size: 0.84rem; font-weight: 700;
  color: var(--primary); background: var(--card); border: var(--vm-bw) solid var(--border);
  border-radius: 12px; padding: 2px 6px;
}
.vm-q-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; }
.vm-q-btn {
  font-family: var(--vm-f-mono); font-size: 0.68rem; font-weight: 700; padding: 4px 0;
  border-radius: 10px !important; border: 1.5px solid var(--border); background: var(--card);
  color: var(--foreground); cursor: pointer; text-align: center;
}
.vm-q-btn[data-active="true"] { background: var(--primary); color: var(--primary-foreground); border-color: var(--primary); }

/* 4. ARCO 180° COCKPIT */
.vm-arc {
  display: flex; align-items: center; gap: 8px; padding: 5px 8px;
  border-radius: 16px; background: var(--content); border: var(--vm-bw) solid var(--border);
}
.vm-arc-svg { position: relative; width: 78px; height: 46px; flex-shrink: 0; cursor: ns-resize; touch-action: none; }
.vm-arc-svg svg { width: 100%; height: 100%; display: block; }
.vm-arc-val {
  position: absolute; left: 0; right: 0; bottom: 1px; text-align: center;
  font-family: var(--vm-f-mono); font-size: 0.74rem; font-weight: 700; color: var(--primary); pointer-events: none;
}

/* 5. PÍLDORAS 1-TOQUE */
.vm-chips { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; }

/* 6. MIX GRAFITO (COMIC-INK METALLIC RAIL + HEAT CELLS) */
.vm-gmix { display: flex; flex-direction: column; gap: 4px; }
.vm-gmix-rail {
  position: relative; height: 24px; border-radius: 999px;
  background: linear-gradient(180deg, #1d242e, #313c4a);
  border: 2.2px solid #0d1014; box-shadow: 2px 2px 0 #0d1014; cursor: ew-resize; touch-action: none;
}
.vm-gmix-ticks {
  position: absolute; inset: 0 10px; pointer-events: none;
  background-image: repeating-linear-gradient(90deg, rgba(255,255,255,0.28) 0 2px, transparent 2px 11px);
}
.vm-gmix-thumb {
  position: absolute; top: -4px; width: 18px; height: 28px; transform: translateX(-50%);
  border-radius: 4px; border: 2px solid #0d1014;
  background: linear-gradient(90deg, #9aa6b4 0 30%, #ef685a 30% 70%, #9aa6b4 70% 100%);
  box-shadow: 2px 2px 0 #0d1014; pointer-events: none;
}
.vm-gmix-cells {
  display: grid; grid-template-columns: repeat(10, 1fr); gap: 2px; padding: 3px;
  background: #181e27; border: 2px solid #0d1014; border-radius: 8px; box-shadow: 2px 2px 0 #0d1014;
}
.vm-gmix-c { height: 15px; border-radius: 2px; border: 1px solid #0d1014; background: #2c3542; cursor: pointer; }
.vm-gmix-c.lit-lo { background: #2c7a5b; }
.vm-gmix-c.lit-md { background: #f6c84c; }
.vm-gmix-c.lit-hi { background: #ef685a; }

```


## 9.2 assets/vm-controls-engine.js (458 líneas)

_Motor Compartido de Controles Interactivos (6 arquitecturas: Barra Táctil, Dial Braun, Botonera, Arco 180°, Píldoras, Mix Grafito + Acuarela Botánica)_

```javascript
/* =============================================================================
   VM CONTROLS & 5-STYLE ENGINE — Estudio Total Pack
   5 Visual Styles: [linen_jade (default), parchment_jade, warm_night, grafito_comic, grafito_boceto]
   6 Controls: [fillbar (default), braun, keypad, arc, chips, grafito_mix] + Day/Night button
   ============================================================================= */
(() => {
  'use strict';

  const STYLE_LIST = [
    ['linen_jade',     '★ Lino & Jade'],
    ['parchment_jade', 'Pergamino & Jade'],
    ['warm_night',     'Noche Cálida & Menta'],
    ['grafito_comic',  'Grafito & Tinta (Cómic)'],
    ['grafito_boceto', 'Grafito Boceto (Claro)']
  ];
  const DARK_STYLES = new Set(['warm_night', 'grafito_comic']);
  const VALID_STYLES = new Set(STYLE_LIST.map(x => x[0]));

  const CTRL_LIST = [
    ['fillbar',     'Barra Táctil Directa'],
    ['braun',       'Dial Braun'],
    ['keypad',      'Botonera Rápida'],
    ['arc',         'Arco 180° Cockpit'],
    ['chips',       'Píldoras 1-Toque'],
    ['grafito_mix', 'Mix Grafito (Cómic)']
  ];
  const VALID_CTRLS = new Set(CTRL_LIST.map(x => x[0]));

  const LS_STYLE = 'vm_visual_style_v1';
  const LS_CTRL  = 'vm_ctrl_style_v2';

  let currentVisual = 'linen_jade';
  let lastLightVisual = 'linen_jade';
  let currentStyle = 'fillbar';
  try {
    const sv = localStorage.getItem(LS_STYLE);
    if (sv && VALID_STYLES.has(sv)) currentVisual = sv;
    const sc = localStorage.getItem(LS_CTRL);
    if (sc && VALID_CTRLS.has(sc)) currentStyle = sc;
  } catch {}

  const protoValDesc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  const registries = [];

  function isNight() {
    return DARK_STYLES.has(currentVisual) || document.documentElement.classList.contains('light');
  }

  window.VM_THEME = {
    isNight,
    palette() {
      const n = isNight();
      const comic = currentVisual === 'grafito_comic';
      return comic ? {
        night: true, canvasBg: '#1a1d2b', ink: '#f8fafc', muted: '#c4d0de',
        grid: 'rgba(84, 227, 224, 0.11)', jade: '#54e3e0', teal: '#54e3e0', ochre: '#f6c84c', terra: '#ef685a',
        stroke: 'rgba(84, 227, 224, 0.85)', trachea: 'rgba(248, 250, 252, 0.80)'
      } : (n ? {
        night: true, canvasBg: '#13120f', ink: '#ffffff', muted: '#a6b2c2',
        grid: 'rgba(239, 229, 208, 0.09)', jade: '#48b88c', teal: '#52b2cf', ochre: '#d9a44b', terra: '#e05c4d',
        stroke: 'rgba(72, 184, 140, 0.76)', trachea: 'rgba(239, 229, 208, 0.72)'
      } : {
        night: false, canvasBg: '#f7f3eb', ink: '#111418', muted: '#4b5563',
        grid: 'rgba(90, 78, 62, 0.12)', jade: '#2c7a5b', teal: '#3b8ea5', ochre: '#c78b28', terra: '#cf5637',
        stroke: 'rgba(44, 122, 91, 0.80)', trachea: 'rgba(17, 20, 24, 0.70)'
      });
    },
    drawWatercolorClusters(ctx, lx, cy, side, rx, ry, collapseFrac, stressFrac) {
      const p = window.VM_THEME.palette();
      ctx.save();
      for (let b = 0; b < 5; b++) {
        const by = cy - ry * 0.56 + b * ry * 0.29;
        const isBase = b >= 3 && collapseFrac > 0.25;
        const isTopStress = b <= 1 && stressFrac > 0.30;
        const col = isBase || isTopStress ? p.terra : (b === 2 && collapseFrac > 0.15 ? p.ochre : p.jade);

        ctx.beginPath();
        ctx.moveTo(lx + side * rx * 0.10, cy - ry * 0.18);
        ctx.quadraticCurveTo(lx + side * rx * 0.48, by - 7, lx + side * rx * 0.80, by);
        ctx.strokeStyle = col;
        ctx.globalAlpha = p.night ? 0.56 : 0.46;
        ctx.lineWidth = 1.9;
        ctx.lineCap = 'round';
        ctx.stroke();

        for (let k = 0; k < 3; k++) {
          const cxA = lx + side * rx * (0.50 + k * 0.15);
          const cyA = by + (k - 1) * 8;
          const rad = isBase ? Math.max(3.6, 7.2 * (1 - collapseFrac * 0.5)) : (isTopStress ? 9.5 : 7.8);
          ctx.beginPath();
          ctx.arc(cxA, cyA, rad, 0, Math.PI * 2);
          ctx.fillStyle = col;
          ctx.globalAlpha = isBase ? 0.44 : (p.night ? 0.26 : 0.20);
          ctx.fill();
          ctx.strokeStyle = col;
          ctx.globalAlpha = p.night ? 0.66 : 0.52;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }
      ctx.restore();
    }
  };

  function getMeta(input) {
    const min = parseFloat(input.min);
    const max = parseFloat(input.max);
    const step = parseFloat(input.step) || 1;
    const dec = (String(input.step || '1').split('.')[1] || '').length;
    const raw = parseFloat(protoValDesc ? protoValDesc.get.call(input) : input.value);
    const lo = isNaN(min) ? 0 : min;
    const hi = isNaN(max) ? 100 : max;
    const val = isNaN(raw) ? lo : raw;
    const f = hi > lo ? Math.max(0, Math.min(1, (val - lo) / (hi - lo))) : 0;
    const fmt = v => dec > 0 ? Number(v).toFixed(dec) : String(Math.round(v));
    return { min: lo, max: hi, step, dec, val, f, fmt };
  }

  function snap(m, raw) {
    const clamped = Math.max(m.min, Math.min(m.max, raw));
    const stepped = m.min + Math.round((clamped - m.min) / m.step) * m.step;
    return Math.max(m.min, Math.min(m.max, Number(stepped.toFixed(m.dec))));
  }

  function commitValue(input, nextVal, item) {
    const m = getMeta(input);
    const snapped = snap(m, nextVal);
    if (Math.abs(snapped - m.val) < 1e-9) return;
    if (protoValDesc && protoValDesc.set) protoValDesc.set.call(input, String(snapped));
    else input.value = String(snapped);
    updateWidget(item);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function cssVar(name, fb) {
    return (getComputedStyle(document.documentElement).getPropertyValue(name) || '').trim() || fb;
  }

  function buildMarkup(item) {
    const { input, host, idx } = item;
    const m = getMeta(input);
    const style = currentStyle;
    host.dataset.ctrlMode = style;

    if (style === 'fillbar') {
      host.innerHTML = `<div class="vm-fillbar-row">
        <button type="button" class="vm-st-btn" data-vm-step="-1" aria-label="Disminuir">−</button>
        <div class="vm-fillbar" data-vm-bar>
          <div class="vm-fillbar-in" data-vm-fill></div>
          <div class="vm-fillbar-txt"><span>${m.fmt(m.min)}</span><span class="vm-fb-center" data-vm-val>${m.fmt(m.val)}</span><span>${m.fmt(m.max)}</span></div>
        </div>
        <button type="button" class="vm-st-btn" data-vm-step="1" aria-label="Aumentar">+</button>
      </div>`;
    } else if (style === 'braun') {
      host.innerHTML = `<div class="vm-braun">
        <div class="vm-braun-svg" data-vm-drag="y"></div>
        <div class="vm-braun-side">
          <span class="vm-braun-hint">${m.fmt(m.min)}–${m.fmt(m.max)}</span>
          <div class="vm-step-pair">
            <button type="button" class="vm-st-btn" data-vm-step="-1">−</button>
            <button type="button" class="vm-st-btn" data-vm-step="1">+</button>
          </div>
        </div>
      </div>`;
    } else if (style === 'keypad') {
      const qs = [0.15, 0.40, 0.68, 0.92].map(p => snap(m, m.min + p * (m.max - m.min)));
      host.innerHTML = `<div class="vm-keypad">
        <div class="vm-keypad-top">
          <button type="button" class="vm-st-btn" data-vm-step="-1">−</button>
          <span class="vm-keypad-val" data-vm-val>${m.fmt(m.val)}</span>
          <button type="button" class="vm-st-btn" data-vm-step="1">+</button>
        </div>
        <div class="vm-q-row">${qs.map(v => `<button type="button" class="vm-q-btn" data-vm-set="${v}">${m.fmt(v)}</button>`).join('')}</div>
      </div>`;
    } else if (style === 'arc') {
      host.innerHTML = `<div class="vm-arc">
        <div class="vm-arc-svg" data-vm-drag="y"></div>
        <div class="vm-braun-side">
          <span class="vm-braun-hint">${m.fmt(m.min)}–${m.fmt(m.max)}</span>
          <div class="vm-step-pair">
            <button type="button" class="vm-st-btn" data-vm-step="-1">−</button>
            <button type="button" class="vm-st-btn" data-vm-step="1">+</button>
          </div>
        </div>
      </div>`;
    } else if (style === 'chips') {
      const cs = [0, 0.25, 0.5, 0.75, 1].map(p => snap(m, m.min + p * (m.max - m.min)));
      host.innerHTML = `<div class="vm-chips">${cs.map(v => `<button type="button" class="vm-q-btn" data-vm-set="${v}">${m.fmt(v)}</button>`).join('')}</div>`;
    } else if (style === 'grafito_mix') {
      const variant = idx % 3;
      if (variant === 0) {
        host.innerHTML = `<div class="vm-braun" style="border:2.2px solid #0d1014;box-shadow:2px 2px 0 #0d1014">
          <div class="vm-braun-svg" data-vm-drag="y" data-gmix-dial></div>
          <div class="vm-braun-side">
            <span class="vm-braun-hint">${m.fmt(m.min)}–${m.fmt(m.max)}</span>
            <div class="vm-step-pair">
              <button type="button" class="vm-st-btn" data-vm-step="-1">−</button>
              <button type="button" class="vm-st-btn" data-vm-step="1">+</button>
            </div>
          </div>
        </div>`;
      } else if (variant === 1) {
        host.innerHTML = `<div class="vm-gmix">
          <div class="vm-gmix-rail" data-vm-bar><div class="vm-gmix-ticks"></div><div class="vm-gmix-thumb" data-vm-thumb></div></div>
        </div>`;
      } else {
        host.innerHTML = `<div class="vm-gmix-cells">${Array.from({ length: 10 }, (_, i) => `<div class="vm-gmix-c" data-vm-seg="${i}"></div>`).join('')}</div>`;
      }
    }

    bindHostEvents(item);
    updateWidget(item);
  }

  function bindHostEvents(item) {
    const { input, host } = item;
    host.querySelectorAll('[data-vm-step]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const m = getMeta(input);
        commitValue(input, m.val + Number(btn.dataset.vmStep) * m.step, item);
      });
    });
    host.querySelectorAll('[data-vm-set]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        commitValue(input, Number(btn.dataset.vmSet), item);
      });
    });
    host.querySelectorAll('[data-vm-seg]').forEach(cell => {
      cell.addEventListener('click', e => {
        e.stopPropagation();
        const m = getMeta(input);
        commitValue(input, m.min + (Number(cell.dataset.vmSeg) / 9) * (m.max - m.min), item);
      });
    });
    host.querySelectorAll('[data-vm-drag]').forEach(el => {
      let dragging = false, start = 0, acc = 0;
      el.addEventListener('pointerdown', e => {
        dragging = true; start = e.clientY; acc = 0;
        if (el.setPointerCapture) try { el.setPointerCapture(e.pointerId); } catch {}
      });
      window.addEventListener('pointermove', e => {
        if (!dragging) return;
        acc += (start - e.clientY); start = e.clientY;
        while (Math.abs(acc) >= 8) {
          const m = getMeta(input);
          commitValue(input, m.val + (acc > 0 ? m.step : -m.step), item);
          acc += acc > 0 ? -8 : 8;
        }
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      el.addEventListener('wheel', e => {
        e.preventDefault();
        const m = getMeta(input);
        commitValue(input, m.val + (e.deltaY < 0 ? m.step : -m.step), item);
      }, { passive: false });
    });
    host.querySelectorAll('[data-vm-bar]').forEach(bar => {
      const setFromX = clientX => {
        const r = bar.getBoundingClientRect();
        const f = Math.max(0, Math.min(1, (clientX - r.left) / Math.max(1, r.width)));
        const m = getMeta(input);
        commitValue(input, m.min + f * (m.max - m.min), item);
      };
      let down = false;
      bar.addEventListener('pointerdown', e => {
        down = true; setFromX(e.clientX);
        if (bar.setPointerCapture) try { bar.setPointerCapture(e.pointerId); } catch {}
      });
      window.addEventListener('pointermove', e => { if (down) setFromX(e.clientX); });
      window.addEventListener('pointerup', () => { down = false; });
    });
  }

  function updateWidget(item) {
    const { input, host } = item;
    const m = getMeta(input);
    const pct = Math.round(m.f * 100);
    const style = currentStyle;
    const primary = cssVar('--primary', '#2c7a5b');
    const border = cssVar('--border', '#cfc2af');
    const card = cssVar('--card', '#fbf8f3');

    host.querySelectorAll('[data-vm-val]').forEach(el => { el.textContent = m.fmt(m.val); });

    if (style === 'fillbar') {
      const fill = host.querySelector('[data-vm-fill]');
      if (fill) fill.style.width = `${pct}%`;
    } else if (style === 'braun') {
      const el = host.querySelector('.vm-braun-svg');
      if (el) {
        const r = 21, cx = 27, cy = 27, circ = 2 * Math.PI * r, sweep = circ * 0.75;
        const dash = sweep * m.f, deg = -135 + m.f * 270, rad = (deg - 90) * Math.PI / 180;
        const kx = cx + 13 * Math.cos(rad), ky = cy + 13 * Math.sin(rad);
        el.innerHTML = `<svg viewBox="0 0 54 54">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${border}" stroke-width="4.4" stroke-dasharray="${sweep.toFixed(1)} ${circ.toFixed(1)}" stroke-linecap="round" transform="rotate(135 ${cx} ${cy})"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${primary}" stroke-width="4.4" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" stroke-linecap="round" transform="rotate(135 ${cx} ${cy})"/>
          <circle cx="${cx}" cy="${cy}" r="15.5" fill="${card}" stroke="${border}" stroke-width="1.4"/>
          <circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="2.2" fill="${primary}"/>
        </svg><div class="vm-braun-center">${m.fmt(m.val)}</div>`;
      }
    } else if (style === 'arc') {
      const el = host.querySelector('.vm-arc-svg');
      if (el) {
        const r = 30, cx = 39, cy = 38, semi = Math.PI * r;
        el.innerHTML = `<svg viewBox="0 0 78 46">
          <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${border}" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${primary}" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="${(semi * m.f).toFixed(1)} ${semi.toFixed(1)}"/>
        </svg><div class="vm-arc-val">${m.fmt(m.val)}</div>`;
      }
    } else if (style === 'keypad' || style === 'chips') {
      let bestBtn = null, bestDiff = Infinity;
      host.querySelectorAll('[data-vm-set]').forEach(btn => {
        const diff = Math.abs(Number(btn.dataset.vmSet) - m.val);
        if (diff < bestDiff) { bestDiff = diff; bestBtn = btn; }
        btn.dataset.active = 'false';
      });
      if (bestBtn && bestDiff <= m.step * 1.1) bestBtn.dataset.active = 'true';
    } else if (style === 'grafito_mix') {
      const dial = host.querySelector('[data-gmix-dial]');
      if (dial) {
        const cx = 27, cy = 27, R = 22, N = 8, startDeg = -130, sweepDeg = 260;
        const pt = (r, d) => { const a = (d - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
        let segs = '';
        for (let i = 0; i < N; i++) {
          const a0 = startDeg + (i / N) * sweepDeg + 2, a1 = startDeg + ((i + 1) / N) * sweepDeg - 2;
          const lit = (i + 0.5) / N <= m.f + 0.04;
          const col = !lit ? '#2c3542' : (i >= 6 ? '#ef685a' : (i >= 4 ? '#f6a43c' : '#f6c84c'));
          const [x1,y1] = pt(R, a0), [x2,y2] = pt(R, a1), [x3,y3] = pt(R - 5.5, a1), [x4,y4] = pt(R - 5.5, a0);
          segs += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${R},${R} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)} L${x3.toFixed(1)},${y3.toFixed(1)} A${R-5.5},${R-5.5} 0 0 0 ${x4.toFixed(1)},${y4.toFixed(1)} Z" fill="${col}" stroke="#0d1014" stroke-width="1.3"/>`;
        }
        const nd = startDeg + m.f * sweepDeg, [nx, ny] = pt(14, nd);
        dial.innerHTML = `<svg viewBox="0 0 54 54">${segs}<circle cx="${cx}" cy="${cy}" r="13" fill="#6d7b8c" stroke="#0d1014" stroke-width="1.8"/><line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#ef685a" stroke-width="2.6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="3" fill="#e5edf5" stroke="#0d1014" stroke-width="1.3"/></svg>`;
      }
      const thumb = host.querySelector('[data-vm-thumb]');
      if (thumb) thumb.style.left = `${Math.max(8, Math.min(92, pct))}%`;
      const litN = Math.max(1, Math.round(m.f * 10));
      host.querySelectorAll('[data-vm-seg]').forEach(cell => {
        const i = Number(cell.dataset.vmSeg);
        cell.className = 'vm-gmix-c' + (i < litN ? (i >= 7 ? ' lit-hi' : (i >= 4 ? ' lit-md' : ' lit-lo')) : '');
      });
    }
  }

  function enhanceRange(input) {
    if (input.dataset.vmEnhanced === '1') return;
    input.dataset.vmEnhanced = '1';
    input.classList.add('vm-range-hidden');

    const host = document.createElement('div');
    host.className = 'vm-ctrl-host';
    if (input.dataset.tip) host.dataset.tip = input.dataset.tip;
    input.insertAdjacentElement('afterend', host);

    const item = { input, host, idx: registries.length };
    registries.push(item);

    if (protoValDesc && protoValDesc.get && protoValDesc.set) {
      Object.defineProperty(input, 'value', {
        configurable: true,
        get() { return protoValDesc.get.call(this); },
        set(v) {
          protoValDesc.set.call(this, v);
          updateWidget(item);
        }
      });
    }

    input.addEventListener('input', () => updateWidget(item));
    input.addEventListener('change', () => updateWidget(item));
    buildMarkup(item);
  }

  function setVisualStyle(styleId, emit = true) {
    if (!VALID_STYLES.has(styleId)) return;
    currentVisual = styleId;
    if (!DARK_STYLES.has(styleId)) lastLightVisual = styleId;
    document.documentElement.dataset.vmStyle = styleId;
    document.documentElement.classList.toggle('light', DARK_STYLES.has(styleId));
    try { localStorage.setItem(LS_STYLE, styleId); } catch {}
    const sel = document.getElementById('vm-style-select');
    if (sel && sel.value !== styleId) sel.value = styleId;
    syncThemeButton();
    registries.forEach(updateWidget);
    if (emit) window.dispatchEvent(new Event('themechange'));
  }

  function setControlStyle(style) {
    if (!VALID_CTRLS.has(style)) return;
    currentStyle = style;
    try { localStorage.setItem(LS_CTRL, style); } catch {}
    registries.forEach(item => buildMarkup(item));
    const sel = document.getElementById('vm-ctrl-select');
    if (sel && sel.value !== style) sel.value = style;
  }

  function syncThemeButton() {
    const btn = document.getElementById('btn-theme');
    if (!btn) return;
    const night = isNight();
    btn.textContent = night ? '☀ Día' : '☾ Noche';
    btn.title = night ? 'Cambiar a modo Día' : 'Cambiar a modo Noche Cálida';
  }

  function injectHeaderSwitchers() {
    const btnTheme = document.getElementById('btn-theme');
    if (!btnTheme || document.getElementById('vm-ctrl-select')) return;

    // 1. Visual Style 5-Theme Selector (🎨)
    const styleWrap = document.createElement('label');
    styleWrap.className = 'vm-ctrl-picker';
    styleWrap.title = 'Elegir estilo visual (5 estilos del Estudio Total)';
    styleWrap.innerHTML = `<span>🎨</span><select id="vm-style-select" aria-label="Estilo visual">${STYLE_LIST.map(([id, lbl]) => `<option value="${id}"${id === currentVisual ? ' selected' : ''}>${lbl}</option>`).join('')}</select>`;
    btnTheme.insertAdjacentElement('beforebegin', styleWrap);
    styleWrap.querySelector('select').addEventListener('change', e => setVisualStyle(e.target.value, true));

    // 2. Control Architecture 6-Type Selector (🎛)
    const ctrlWrap = document.createElement('label');
    ctrlWrap.className = 'vm-ctrl-picker';
    ctrlWrap.title = 'Cambiar estilo de controles interactivos';
    ctrlWrap.innerHTML = `<span>🎛</span><select id="vm-ctrl-select" aria-label="Tipo de controles">${CTRL_LIST.map(([id, lbl]) => `<option value="${id}"${id === currentStyle ? ' selected' : ''}>${lbl}</option>`).join('')}</select>`;
    btnTheme.insertAdjacentElement('beforebegin', ctrlWrap);
    ctrlWrap.querySelector('select').addEventListener('change', e => setControlStyle(e.target.value));

    // Sync Day/Night button cleanly with the 5 visual styles
    btnTheme.addEventListener('click', () => {
      setTimeout(() => {
        const nowNight = document.documentElement.classList.contains('light');
        setVisualStyle(nowNight ? 'warm_night' : (lastLightVisual || 'linen_jade'), true);
      }, 0);
    });

    setVisualStyle(currentVisual, false);
  }

  function boot() {
    injectHeaderSwitchers();
    document.querySelectorAll('input[type="range"]').forEach(enhanceRange);
    window.addEventListener('themechange', () => {
      syncThemeButton();
      registries.forEach(updateWidget);
    });
    setTimeout(() => window.dispatchEvent(new Event('themechange')), 60);
  }

  window.VM_CONTROLS = {
    setStyle: setControlStyle,
    setVisualStyle,
    styles: STYLE_LIST,
    list: CTRL_LIST,
    refresh: () => registries.forEach(updateWidget)
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

```


## 9.3 pb980/index.html (2,363 líneas)

_Simulador 1 · PB-980 / Hamilton Beca (Reclutamiento PEEP automático, umbral sobredistensión PEEP 18, paradoja FR→CO₂, capnografía, tendencias SpO₂/CO₂)_

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>PB-980 / Hamilton Beca — Simulador Interactivo con Pulmón Vivo</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    :root {
      --background: #101319; --card: #161a22; --content: #1c222d;
      --border: #2a3240; --card-border: #232a37;
      --foreground: #eef2f7; --muted-foreground: #8f9cb2;
      --primary: #4ea8de; --primary-foreground: #081826;
      --success: #34b37e; --warning: #e09f3e; --error: #e05a5a;
      --chart-1: #4ea8de; --chart-2: #34b37e; --chart-3: #e09f3e;
      --chart-4: #e05a5a; --chart-5: #9b87f5;
      --venous: #5b79c9; --arterial: #e05a5a;
    }
    html.skin-hamilton {
      --background: #0c1014; --card: #121820; --content: #18212b;
      --border: #263544; --card-border: #1e2b38;
      --primary: #2dd4bf; --primary-foreground: #042f2e;
      --chart-1: #2dd4bf; --chart-2: #60a5fa; --chart-3: #f59e0b;
    }
    html.light {
      --background: #f3f5f8; --card: #ffffff; --content: #eef2f7;
      --border: #d8e0ea; --card-border: #e4eaf2;
      --foreground: #141a24; --muted-foreground: #5a667c;
      --primary: #0f6cbd; --primary-foreground: #ffffff;
      --success: #188656; --warning: #b86c0e; --error: #c73838;
      --chart-1: #0f6cbd; --chart-2: #188656; --chart-3: #b86c0e;
      --chart-4: #c73838; --chart-5: #6d4aff;
      --venous: #3f5fb5; --arterial: #c73838;
    }
    html.light.skin-hamilton {
      --primary: #0d9488; --primary-foreground: #ffffff;
      --chart-1: #0d9488; --chart-2: #2563eb;
    }
    * { box-sizing: border-box; }
    input[type="range"] { accent-color: var(--primary); height: 6px; border-radius: 999px; cursor: pointer; }
    .seg-btn { transition: background-color 0.14s, color 0.14s, border-color 0.14s, transform 0.08s; }
    .seg-btn:active { transform: scale(0.97); }
    .seg-btn[data-active="true"] { background: var(--primary); color: var(--primary-foreground); border-color: var(--primary); }
    .knob-card { background: var(--content); border: 1px solid var(--card-border); border-radius: 0.65rem; padding: 0.55rem 0.65rem; transition: border-color 0.18s; }
    .knob-card:hover { border-color: var(--border); }
    .knob-card.pending { border-color: var(--warning); box-shadow: 0 0 0 1px var(--warning); }
    .step-btn {
      width: 28px; height: 26px; display: inline-flex; align-items: center; justify-content: center;
      border-radius: 0.45rem; border: 1px solid var(--border); background: var(--card);
      font-weight: 700; font-size: 14px; line-height: 1; cursor: pointer; user-select: none;
      transition: background-color 0.12s, border-color 0.12s;
    }
    .step-btn:hover { border-color: var(--primary); color: var(--primary); }
    .quick-pill {
      padding: 2px 0; font-size: 11px; font-family: ui-monospace, monospace; font-weight: 600;
      border-radius: 0.35rem; border: 1px solid var(--border); background: var(--card);
      color: var(--muted-foreground); cursor: pointer; transition: all 0.12s;
    }
    .quick-pill:hover { border-color: var(--primary); color: var(--foreground); }
    .quick-pill[data-active="true"] { background: var(--primary); color: var(--primary-foreground); border-color: var(--primary); }
    .vital-card { background: var(--content); border: 1px solid var(--card-border); border-radius: 0.65rem; padding: 0.55rem 0.7rem; transition: border-color 0.25s; position: relative; }
    .delta-pill { font-size: 0.72rem; font-family: ui-monospace, monospace; font-weight: 700; padding: 1px 6px; border-radius: 999px; }
    /* Layout-locked typography scaling: root stays 16px so Tailwind spacing, widths, gaps & header NEVER shift! */
    html { font-size: 16px; scrollbar-gutter: stable; --fs: 1; }
    html.fs-lg { --fs: 1.13; }
    html.fs-xl { --fs: 1.25; }
    body { overflow-x: hidden; }
    .font-mono { font-variant-numeric: tabular-nums; }
    main * { min-width: 0; }
    html.fs-lg main .text-xs, html.fs-xl main .text-xs,
    html.fs-lg #hover-popover .text-xs, html.fs-xl #hover-popover .text-xs,
    html.fs-lg [id*="modal"] .text-xs, html.fs-xl [id*="modal"] .text-xs { font-size: calc(0.75rem * var(--fs)) !important; line-height: 1.38 !important; }
    html.fs-lg main .text-sm, html.fs-xl main .text-sm,
    html.fs-lg #hover-popover .text-sm, html.fs-xl #hover-popover .text-sm,
    html.fs-lg [id*="modal"] .text-sm, html.fs-xl [id*="modal"] .text-sm { font-size: calc(0.875rem * var(--fs)) !important; line-height: 1.4 !important; }
    html.fs-lg main .text-base, html.fs-xl main .text-base { font-size: calc(1rem * var(--fs)) !important; line-height: 1.35 !important; }
    html.fs-lg main .text-lg, html.fs-xl main .text-lg { font-size: calc(1.125rem * var(--fs)) !important; line-height: 1.28 !important; }
    html.fs-lg main .text-xl, html.fs-xl main .text-xl { font-size: calc(1.25rem * var(--fs)) !important; line-height: 1.22 !important; }
    html.fs-lg main .text-2xl, html.fs-xl main .text-2xl { font-size: calc(1.5rem * var(--fs)) !important; line-height: 1.15 !important; }
    html.fs-lg main [class*="text-[0."], html.fs-xl main [class*="text-[0."],
    html.fs-lg #hover-popover [class*="text-[0."], html.fs-xl #hover-popover [class*="text-[0."] { font-size: calc(0.76rem * var(--fs)) !important; line-height: 1.35 !important; }
    html.fs-lg .gas-pill, html.fs-xl .gas-pill { font-size: calc(0.82rem * var(--fs)) !important; }
    html.fs-lg #hover-popover, html.fs-xl #hover-popover { max-width: 24rem; font-size: calc(0.8rem * var(--fs)) !important; }
    html.fs-lg header .text-xs { font-size: 0.81rem !important; }
    html.fs-xl header .text-xs { font-size: 0.85rem !important; }
    html.fs-lg header .text-sm { font-size: 0.94rem !important; }
    html.fs-xl header .text-sm { font-size: 1rem !important; }
    .gas-pill {
      display: inline-flex; align-items: center; justify-content: center;
      min-width: 3.4rem; padding: 0.14rem 0.4rem; border-radius: 0.4rem;
      font-family: ui-monospace, monospace; font-weight: 800; font-size: 0.8rem;
      line-height: 1.25; font-variant-numeric: tabular-nums; transition: background-color 0.22s, color 0.22s;
    }
    .gas-ok { background: #1e8e00; color: #ffffff; }
    .gas-warn { background: #ea580c; color: #ffffff; }
    .gas-err { background: #dc2626; color: #ffffff; }
    .gas-plain { background: var(--card); color: var(--foreground); border: 1px solid var(--border); }
    @keyframes spotPulse {
      0%, 100% { box-shadow: 0 0 0 2px var(--spot-col, var(--primary)), 0 0 12px -2px var(--spot-col, var(--primary)); }
      50% { box-shadow: 0 0 0 3.5px var(--spot-col, var(--primary)), 0 0 18px 0px var(--spot-col, var(--primary)); }
    }
    .spot-active {
      border-color: var(--spot-col, var(--primary)) !important;
      animation: spotPulse 1.15s ease-in-out infinite;
    }
    .spot-badge {
      position: absolute; top: -9px; right: 8px; z-index: 25;
      padding: 1px 7px; border-radius: 999px; font-size: 0.7rem; font-weight: 800;
      font-family: ui-monospace, monospace; letter-spacing: 0.01em;
      background: var(--spot-col, var(--primary)); color: #08131d;
      box-shadow: 0 2px 8px rgba(0,0,0,0.4); pointer-events: none; white-space: nowrap;
    }
    .guide-step-row {
      display: flex; align-items: flex-start; gap: 5px; padding: 3px 5px; border-radius: 6px;
      cursor: pointer; transition: background-color 0.12s;
    }
    .guide-step-row:hover { background: var(--card); }
    [data-tip] { cursor: help; }
    span[data-tip], label[data-tip] { text-decoration: underline dotted color-mix(in srgb, currentColor 42%, transparent); text-underline-offset: 2px; }
    div[data-tip], button[data-tip], select[data-tip], canvas[data-tip] { text-decoration: none; }
    button[data-tip], select[data-tip] { cursor: pointer; }
    div[data-tip] { cursor: default; }
    #hover-popover {
      position: fixed; z-index: 95; max-width: 21rem; pointer-events: none;
      background: var(--card); color: var(--foreground); border: 1.5px solid var(--primary);
      border-radius: 0.65rem; padding: 0.6rem 0.75rem; box-shadow: 0 12px 28px rgba(0,0,0,0.45);
      font-size: 0.8rem; line-height: 1.4;
      transition: opacity 0.1s;
    }
    canvas { display: block; width: 100%; height: 100%; }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
  </style>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,700;1,800&family=Barlow:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&family=IBM+Plex+Mono:wght@500;600;700&family=Outfit:wght@600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../assets/vm-design-system.css" />
</head>
<body class="bg-[var(--background)] text-[var(--foreground)] antialiased m-0 p-0 min-h-screen flex flex-col text-sm">

  <!-- TOP BAR: BRAND SKIN + 4 CLINICAL CASES + FONT SIZE + ACTIONS -->
  <header class="shrink-0 bg-[var(--card)] border-b border-[var(--border)] px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
    <div class="flex flex-wrap items-center gap-2 min-w-0">
      <div class="flex items-center gap-0.5 bg-[var(--content)] p-0.5 rounded-lg border border-[var(--border)] shrink-0">
        <button id="skin-pb" class="seg-btn px-2.5 py-1 text-xs font-bold rounded-md cursor-pointer" data-active="true" data-tip="skin_pb">PB-980</button>
        <button id="skin-ham" class="seg-btn px-2.5 py-1 text-xs font-bold rounded-md cursor-pointer" data-active="false" data-tip="skin_ham">Hamilton</button>
      </div>

      <div class="flex flex-wrap items-center gap-1 bg-[var(--content)] p-0.5 rounded-lg border border-[var(--border)]">
        <button class="seg-btn px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer" data-case="pneumonia_beca" data-active="true" data-tip="case_pneu">1 · Neumonía (SpO₂ 80%)</button>
        <button class="seg-btn px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer" data-case="copd_fr" data-active="false" data-tip="case_copd">2 · EPOC (FR→CO₂)</button>
        <button class="seg-btn px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer" data-case="ards_nonrecr" data-active="false" data-tip="case_fibr">3 · Fibrosis</button>
        <button class="seg-btn px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer" data-case="normal_lung" data-active="false" data-tip="case_norm">4 · Sano</button>
      </div>
    </div>

    <div class="flex flex-wrap items-center gap-1.5">
      <span id="alarm-banner" class="px-2.5 py-1 rounded-md text-xs font-semibold border border-[var(--border)] bg-[var(--content)]" data-tip="alarm">✓ Estable</span>
      <div class="flex items-center gap-0.5 bg-[var(--content)] p-0.5 rounded-lg border border-[var(--border)]" data-tip="font_size" role="group" aria-label="Tamaño de letra">
        <button class="seg-btn fs-btn px-2 py-0.5 text-xs font-bold rounded cursor-pointer" data-fs="md" data-active="true">A</button>
        <button class="seg-btn fs-btn px-2 py-0.5 text-xs font-bold rounded cursor-pointer" data-fs="lg" data-active="false">A+</button>
        <button class="seg-btn fs-btn px-2 py-0.5 text-xs font-bold rounded cursor-pointer" data-fs="xl" data-active="false">A++</button>
      </div>
      <button id="btn-guide" class="seg-btn px-2 py-1 text-xs font-bold rounded-md border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-active="true" data-tip="guide">💡 Guía: ON</button>
      <button id="btn-insp-hold" class="px-2 py-1 text-xs font-semibold rounded-md border border-[var(--border)] bg-[var(--content)] hover:border-[var(--primary)] cursor-pointer" data-tip="hold_insp">Pausa Insp.</button>
      <button id="btn-exp-hold" class="px-2 py-1 text-xs font-semibold rounded-md border border-[var(--border)] bg-[var(--content)] hover:border-[var(--primary)] cursor-pointer" data-tip="hold_exp">Pausa Esp.</button>
      <button id="btn-pause" class="px-2 py-1 text-xs font-medium rounded-md border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-tip="pause">⏸</button>
      <button id="btn-theme" class="px-2 py-1 text-xs font-medium rounded-md border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-tip="theme">☀/☾</button>
    </div>
  </header>

  <!-- SPACIOUS 3-COLUMN PARALLEL COCKPIT: CONTROLS (LEFT) | LIVING LUNG + WAVEFORMS (CENTER) | BIG ICU MONITOR + TREND (RIGHT) -->
  <main class="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 p-3 items-start">

    <!-- COLUMN 1 (3/12): TACTILE VENTILATOR CONTROLS -->
    <aside class="lg:col-span-3 bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 flex flex-col gap-2.5 min-w-0">
      <div class="grid grid-cols-2 gap-1 bg-[var(--content)] p-1 rounded-lg border border-[var(--border)] shrink-0">
        <button id="tab-vent" class="seg-btn py-1 rounded-md text-xs font-semibold cursor-pointer" data-active="true" data-tip="tab_vent">🎛 Ventilador</button>
        <button id="tab-inst" class="seg-btn py-1 rounded-md text-xs font-semibold cursor-pointer" data-active="false" data-tip="tab_inst">🫁 Paciente</button>
      </div>

      <!-- VENTILATOR CONTROLS PANE -->
      <div id="pane-vent" class="flex-1 flex flex-col justify-between gap-2 min-h-0">
        <div class="space-y-2">
          <!-- Mode selector (auto-adapts PB-980 <-> Hamilton) -->
          <div class="grid grid-cols-4 gap-1">
            <button id="mbtn-vc" class="seg-btn mode-btn py-1 text-[0.78rem] font-bold rounded-md border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-mode="VC" data-active="true" data-tip="mode_vc">A/C VC</button>
            <button id="mbtn-pc" class="seg-btn mode-btn py-1 text-[0.78rem] font-bold rounded-md border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-mode="PC" data-active="false" data-tip="mode_pc">A/C PC</button>
            <button id="mbtn-prvc" class="seg-btn mode-btn py-1 text-[0.78rem] font-bold rounded-md border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-mode="PRVC" data-active="false" data-tip="mode_prvc">VC+</button>
            <button id="mbtn-psv" class="seg-btn mode-btn py-1 text-[0.78rem] font-bold rounded-md border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-mode="PSV" data-active="false" data-tip="mode_psv">PSV</button>
          </div>

          <!-- HERO KNOB 1: PEEP -->
          <div class="knob-card space-y-1.5" id="tile-peep" data-tip="peep">
            <div class="flex items-center justify-between gap-1">
              <div>
                <label for="c-peep" class="text-xs font-bold text-[var(--primary)]" data-tip="peep">PEEP</label>
                <span class="text-[0.75rem] text-[var(--muted-foreground)] ml-1">Presión basal</span>
              </div>
              <div class="flex items-center gap-1">
                <button class="step-btn" data-step="peep" data-delta="-2">−</button>
                <span class="font-mono font-bold text-base w-11 text-center tabular-nums"><span id="vc-peep">5</span></span>
                <button class="step-btn" data-step="peep" data-delta="2">+</button>
              </div>
            </div>
            <input id="c-peep" type="range" min="0" max="26" step="1" value="5" class="w-full" />
            <div class="grid grid-cols-5 gap-1">
              <button class="quick-pill" data-qpeep="5" data-active="true">5</button>
              <button class="quick-pill" data-qpeep="10" data-active="false">10</button>
              <button class="quick-pill" data-qpeep="14" data-active="false">14</button>
              <button class="quick-pill" data-qpeep="18" data-active="false">18</button>
              <button class="quick-pill" data-qpeep="22" data-active="false">22</button>
            </div>
          </div>

          <!-- HERO KNOB 2: FR -->
          <div class="knob-card space-y-1.5" id="tile-rr" data-tip="rr">
            <div class="flex items-center justify-between gap-1">
              <div>
                <label for="c-rr" id="lbl-rr" class="text-xs font-bold text-[var(--primary)]" data-tip="rr">Frecuencia (FR)</label>
                <span class="text-[0.75rem] text-[var(--muted-foreground)] ml-1">/min</span>
              </div>
              <div class="flex items-center gap-1">
                <button class="step-btn" data-step="rr" data-delta="-2">−</button>
                <span class="font-mono font-bold text-base w-11 text-center tabular-nums"><span id="vc-rr">16</span></span>
                <button class="step-btn" data-step="rr" data-delta="2">+</button>
              </div>
            </div>
            <input id="c-rr" type="range" min="6" max="42" step="1" value="16" class="w-full" />
            <div class="grid grid-cols-4 gap-1">
              <button class="quick-pill" data-qrr="12" data-active="false">12</button>
              <button class="quick-pill" data-qrr="16" data-active="true">16</button>
              <button class="quick-pill" data-qrr="26" data-active="false">26</button>
              <button class="quick-pill" data-qrr="34" data-active="false">34</button>
            </div>
          </div>

          <!-- KNOB 3: VT (or PI in PC/PSV) -->
          <div class="knob-card space-y-1" id="tile-vt" data-tip="vt">
            <div class="flex items-center justify-between gap-1">
              <label for="c-vt" class="text-xs font-semibold" data-tip="vt">Volumen (V<sub>T</sub>)</label>
              <div class="flex items-center gap-1">
                <button class="step-btn" data-step="vt" data-delta="-30">−</button>
                <span class="font-mono font-bold text-sm w-14 text-center tabular-nums"><span id="vc-vt">420</span></span>
                <button class="step-btn" data-step="vt" data-delta="30">+</button>
              </div>
            </div>
            <input id="c-vt" type="range" min="220" max="750" step="10" value="420" class="w-full" />
          </div>

          <div class="knob-card hidden space-y-1" id="tile-pi" data-tip="pi">
            <div class="flex items-center justify-between gap-1">
              <label for="c-pi" id="lbl-pi" class="text-xs font-semibold" data-tip="pi">Presión (P<sub>I</sub> / PS)</label>
              <div class="flex items-center gap-1">
                <button class="step-btn" data-step="pi" data-delta="-2">−</button>
                <span class="font-mono font-bold text-sm w-14 text-center tabular-nums"><span id="vc-pi">14</span></span>
                <button class="step-btn" data-step="pi" data-delta="2">+</button>
              </div>
            </div>
            <input id="c-pi" type="range" min="4" max="32" step="1" value="14" class="w-full" />
          </div>

          <!-- KNOB 4: FiO2 -->
          <div class="knob-card space-y-1" id="tile-fio2" data-tip="fio2">
            <div class="flex items-center justify-between gap-1">
              <label for="c-fio2" id="lbl-fio2" class="text-xs font-semibold" data-tip="fio2">FiO₂</label>
              <div class="flex items-center gap-1">
                <button class="step-btn" data-step="fio2" data-delta="-10">−</button>
                <span class="font-mono font-bold text-sm w-14 text-center tabular-nums"><span id="vc-fio2">60</span>%</span>
                <button class="step-btn" data-step="fio2" data-delta="10">+</button>
              </div>
            </div>
            <input id="c-fio2" type="range" min="21" max="100" step="1" value="60" class="w-full" />
          </div>

          <!-- Collapsible Advanced Knobs -->
          <button id="btn-adv-toggle" class="w-full py-1 px-2 text-[0.78rem] font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] bg-[var(--content)] border border-[var(--card-border)] rounded-lg flex items-center justify-between cursor-pointer" data-tip="adv_btn">
            <span>Ajustes finos (Flujo · T<sub>I</sub> · P<sub>max</sub> · P<sub>mus</sub>)</span>
            <span id="adv-chevron">▸</span>
          </button>

          <div id="pane-adv" class="hidden space-y-1.5">
            <div class="knob-card" id="tile-flow" data-tip="flow">
              <div class="flex justify-between text-[0.81rem]"><label for="c-flow" data-tip="flow">Flujo Insp. (V̇)</label><span class="font-mono font-bold"><span id="vc-flow">50</span> L/min</span></div>
              <input id="c-flow" type="range" min="20" max="90" step="5" value="50" class="w-full mt-1" />
            </div>
            <div class="knob-card hidden" id="tile-ti" data-tip="ti">
              <div class="flex justify-between text-[0.81rem]"><label for="c-ti" data-tip="ti">Tiempo Insp. (T<sub>I</sub>)</label><span class="font-mono font-bold"><span id="vc-ti">1.0</span> s</span></div>
              <input id="c-ti" type="range" min="0.5" max="2.2" step="0.1" value="1.0" class="w-full mt-1" />
            </div>
            <div class="grid grid-cols-2 gap-1.5">
              <div class="knob-card" id="tile-pmax" data-tip="pmax">
                <div class="flex justify-between text-[0.78rem]"><label for="c-pmax" data-tip="pmax">P<sub>max</sub></label><span class="font-mono font-bold"><span id="vc-pmax">42</span></span></div>
                <input id="c-pmax" type="range" min="28" max="55" step="1" value="42" class="w-full mt-1" />
              </div>
              <div class="knob-card" id="tile-pmus" data-tip="pmus">
                <div class="flex justify-between text-[0.78rem]"><label for="c-pmus" data-tip="pmus">P<sub>mus</sub></label><span class="font-mono font-bold"><span id="vc-pmus">0</span></span></div>
                <input id="c-pmus" type="range" min="0" max="16" step="1" value="0" class="w-full mt-1" />
              </div>
            </div>
          </div>

          <!-- LIVE ORDERED IMPACT FEED (IN THE SPACE BELOW CONTROLS!) -->
          <div id="live-change-feed" class="bg-[var(--content)] border border-[var(--primary)]/50 rounded-lg p-2 space-y-1.5" data-tip="live_feed">
            <div class="flex items-center justify-between gap-1 border-b border-[var(--card-border)] pb-1">
              <span class="text-[0.78rem] font-bold text-[var(--primary)]">⚡ Efecto de tu cambio (en vivo)</span>
              <span id="feed-action-pill" class="text-[0.72rem] font-mono font-bold px-1.5 py-0.5 rounded bg-[var(--card)] text-[var(--muted-foreground)]">Listo</span>
            </div>
            <div id="feed-list" class="space-y-1 text-[0.78rem] leading-snug text-[var(--foreground)]">
              <div class="text-[var(--muted-foreground)]">Mueve <strong>PEEP</strong>, <strong>FR</strong> o <strong>VT</strong> arriba y aquí te listaré en orden qué sube, qué baja y por qué.</div>
            </div>
          </div>
        </div>

        <div class="pt-1.5 border-t border-[var(--card-border)] space-y-1.5" data-tip="pb_confirm">
          <label class="flex items-center gap-1.5 text-[0.78rem] text-[var(--muted-foreground)] cursor-pointer select-none">
            <input id="chk-pb-confirm" type="checkbox" />
            <span id="lbl-confirm">Confirmar cambios ("Aceptar")</span>
          </label>
          <button id="btn-accept" class="hidden w-full py-1.5 text-xs font-bold rounded-lg bg-[var(--warning)] text-black cursor-pointer">✓ ACEPTAR CAMBIOS</button>
        </div>
      </div>

      <!-- INSTRUCTOR / PATIENT CONFIGURATION PANE -->
      <div id="pane-inst" class="hidden space-y-2 text-xs">
        <div class="text-[0.78rem] text-[var(--muted-foreground)] leading-snug">
          Define el pulmón del paciente y vuelve a <strong>🎛 Ventilador</strong>. Todo responde automáticamente durante la clase.
        </div>

        <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2 space-y-1.5" data-tip="shunt">
          <div class="font-semibold flex justify-between"><span data-tip="shunt">Shunt inicial</span><span id="inst-shunt-lbl" class="font-mono text-[var(--primary)]">Alto (75%)</span></div>
          <div class="grid grid-cols-4 gap-1">
            <button class="seg-btn shunt-lvl py-1 text-xs font-semibold rounded border border-[var(--border)] bg-[var(--card)] cursor-pointer" data-shunt="0" data-active="false">0%</button>
            <button class="seg-btn shunt-lvl py-1 text-xs font-semibold rounded border border-[var(--border)] bg-[var(--card)] cursor-pointer" data-shunt="25" data-active="false">25%</button>
            <button class="seg-btn shunt-lvl py-1 text-xs font-semibold rounded border border-[var(--border)] bg-[var(--card)] cursor-pointer" data-shunt="50" data-active="false">50%</button>
            <button class="seg-btn shunt-lvl py-1 text-xs font-semibold rounded border border-[var(--border)] bg-[var(--card)] cursor-pointer" data-shunt="75" data-active="true">75%</button>
          </div>
        </div>

        <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2 space-y-1" data-tip="cst">
          <div class="flex justify-between font-medium"><span data-tip="cst">Complianza (C<sub>st</sub>)</span><span class="font-mono font-bold"><span id="v-cst">30</span> mL/cmH₂O</span></div>
          <input id="p-cst" type="range" min="16" max="85" step="1" value="30" class="w-full" />
        </div>

        <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2 space-y-1" data-tip="raw">
          <div class="flex justify-between font-medium"><span data-tip="raw">Resistencia (R<sub>aw</sub>)</span><span class="font-mono font-bold"><span id="v-raw">10</span> cmH₂O/L/s</span></div>
          <input id="p-raw" type="range" min="5" max="28" step="1" value="10" class="w-full" />
        </div>

        <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2 space-y-1" data-tip="thresh">
          <div class="flex justify-between font-semibold text-[var(--warning)]"><span data-tip="thresh">Umbral Sobredistensión</span><span class="font-mono font-bold"><span id="v-thresh">18</span> cmH₂O</span></div>
          <input id="p-thresh" type="range" min="10" max="24" step="1" value="18" class="w-full" />
        </div>

        <div class="grid grid-cols-2 gap-1.5">
          <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2 space-y-1" data-tip="metab">
            <label for="p-metab" class="block text-[0.78rem] font-semibold" data-tip="metab">Trastorno Metab.</label>
            <select id="p-metab" class="w-full bg-[var(--card)] border border-[var(--border)] rounded px-1.5 py-1 text-[0.78rem] text-[var(--foreground)]">
              <option value="0" selected>Sin trastorno</option>
              <option value="-4">Acidosis leve</option>
              <option value="-8">Acidosis mod.</option>
              <option value="-12">Acidosis severa</option>
              <option value="4">Alcalosis leve</option>
              <option value="8">Alcalosis mod.</option>
            </select>
          </div>
          <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2 space-y-1" data-tip="alt">
            <label for="p-alt" class="block text-[0.78rem] font-semibold" data-tip="alt">Altitud</label>
            <select id="p-alt" class="w-full bg-[var(--card)] border border-[var(--border)] rounded px-1.5 py-1 text-[0.78rem] text-[var(--foreground)]">
              <option value="0" selected>Nivel del mar (0m)</option>
              <option value="570">Santiago (570m)</option>
              <option value="1600">Altura (1.600m)</option>
              <option value="2500">Avión (2.500m)</option>
              <option value="3640">La Paz (3.640m)</option>
            </select>
          </div>
        </div>
      </div>
    </aside>

    <!-- COLUMN 2 (6/12): BIG LIVING LUNG + CAPILLARY ANIMATION (TOP) & CRISP WAVEFORMS (BOTTOM) -->
    <section class="lg:col-span-6 flex flex-col gap-3 min-w-0">

      <!-- TOP: INTERACTIVE 60FPS LIVING LUNG + FLOWING BLOOD CELLS -->
      <div id="panel-lung" class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-2.5 flex flex-col relative">
        <div class="flex flex-wrap items-center justify-between gap-2 px-1 pb-2 shrink-0">
          <div class="flex items-center gap-2">
            <span id="lung-stage-title" class="text-xs font-bold" data-tip="lung_stage">Pulmón Vivo y Microcirculación</span>
            <span id="alv-state-pill" class="px-2 py-0.5 rounded-full text-xs font-mono font-bold border border-[var(--border)] bg-[var(--content)]" data-tip="lung_stage">Colapso basal</span>
          </div>
          <div class="flex flex-wrap items-center gap-3 text-xs text-[var(--muted-foreground)]">
            <span data-tip="shunt"><span class="inline-block w-2 h-2 rounded-full mr-1" style="background:var(--venous)"></span>Venosa (sin O₂)</span>
            <span data-tip="spo2"><span class="inline-block w-2 h-2 rounded-full mr-1" style="background:var(--arterial)"></span>Oxigenada</span>
            <span data-tip="vdvt"><span class="inline-block w-2 h-2 rounded-full mr-1" style="background:var(--warning)"></span>Zona 1 / CO₂</span>
          </div>
        </div>

        <div class="relative h-[355px] rounded-lg border border-[var(--card-border)] overflow-hidden">
          <canvas id="canvas-lung" class="cursor-help"></canvas>
        </div>
      </div>

      <!-- BOTTOM: HIGH-CLARITY VENTILATOR WAVEFORMS + CAPNOGRAPHY + ALL CURVES MENU -->
      <div id="panel-wave" class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-2.5 flex flex-col relative">
        <div class="flex flex-wrap items-center justify-between gap-2 px-1 pb-2 shrink-0 text-xs">
          <div class="flex flex-wrap items-center gap-2.5 font-mono tabular-nums">
            <span data-tip="ppeak">P<sub>pico</sub> <strong id="m-ppeak">26</strong></span>
            <span data-tip="pplat">P<sub>plat</sub> <strong id="m-pplat">19</strong></span>
            <span data-tip="dp">ΔP <strong id="m-dp">13.6</strong></span>
            <span data-tip="ipeep">iPEEP <strong id="m-ipeep">0.0</strong></span>
            <span data-tip="vte">V<sub>Te</sub> <strong id="m-vte">420</strong></span>
            <span data-tip="ie">I:E <strong id="m-ie">1:4.2</strong></span>
          </div>

          <div class="flex items-center gap-1.5 relative">
            <button id="btn-capno-quick" class="seg-btn px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--content)] text-xs font-bold cursor-pointer" data-active="true" data-tip="capno">Capno</button>
            <button id="btn-curves-menu" class="px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer hover:border-[var(--primary)]" data-tip="curves">Curvas ▾</button>
            <select id="sel-window" class="bg-[var(--content)] border border-[var(--border)] rounded px-1.5 py-0.5 text-xs font-mono text-[var(--foreground)] cursor-pointer" data-tip="window_sec">
              <option value="10" selected>10s</option>
              <option value="15">15s</option>
              <option value="30">30s</option>
            </select>

            <!-- ALL CURVES MULTI-SELECT DROPDOWN (like xLung "Todas las curvas") -->
            <div id="curves-dropdown" class="hidden absolute right-0 top-8 z-40 w-52 bg-[var(--card)] border border-[var(--primary)] rounded-lg p-2.5 shadow-2xl space-y-1 text-xs">
              <div class="flex items-center justify-between pb-1 border-b border-[var(--border)]">
                <span class="font-bold">Todas las curvas</span>
                <button id="btn-curves-all" class="text-xs font-bold text-[var(--primary)] cursor-pointer hover:underline">Activar todas</button>
              </div>
              <label class="flex items-center gap-2 cursor-pointer py-0.5" data-tip="ppeak"><input type="checkbox" id="chk-c-paw" checked /><span>Presión (Paw)</span></label>
              <label class="flex items-center gap-2 cursor-pointer py-0.5" data-tip="flow"><input type="checkbox" id="chk-c-flow" checked /><span>Flujo (L/min)</span></label>
              <label class="flex items-center gap-2 cursor-pointer py-0.5" data-tip="capno"><input type="checkbox" id="chk-c-capno" checked /><span>Capnografía (EtCO₂)</span></label>
              <label class="flex items-center gap-2 cursor-pointer py-0.5" data-tip="vte"><input type="checkbox" id="chk-c-vol" /><span>Volumen (mL)</span></label>
              <label class="flex items-center gap-2 cursor-pointer py-0.5" data-tip="pplat"><input type="checkbox" id="chk-c-palv" checked /><span>P<sub>alv</sub> (alveolar)</span></label>
              <label class="flex items-center gap-2 cursor-pointer py-0.5" data-tip="pmus"><input type="checkbox" id="chk-c-pmus" /><span>P<sub>mus</sub> (esfuerzo)</span></label>
            </div>
          </div>
        </div>

        <div class="relative h-[290px] rounded-lg border border-[var(--card-border)] overflow-hidden" data-tip="waves_box">
          <canvas id="canvas-wave"></canvas>
          <div id="hold-overlay" class="hidden absolute top-2 right-2 px-2.5 py-1 rounded bg-[var(--warning)] text-black text-xs font-bold shadow">PAUSA</div>
        </div>
      </div>
    </section>

    <!-- COLUMN 3 (3/12): BIG BEDSIDE ICU MONITOR + DELTA BADGES + LIVE TITRATION TREND -->
    <aside class="lg:col-span-3 bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 flex flex-col justify-between gap-2.5 min-w-0">

      <!-- 1. BIG HERO VITALS WITH LIVE DELTA VS BASELINE -->
      <div class="grid grid-cols-2 gap-1.5 shrink-0">
        <!-- SpO2 HERO -->
        <div id="card-spo2" class="vital-card" data-tip="spo2">
          <div class="flex items-center justify-between text-[0.78rem] text-[var(--muted-foreground)]">
            <span class="font-semibold" data-tip="spo2">SpO₂</span>
            <span id="delta-spo2" class="delta-pill bg-[var(--card)] text-[var(--muted-foreground)]">basal</span>
          </div>
          <div class="flex items-baseline justify-between mt-0.5">
            <span id="m-spo2" class="font-mono text-2xl font-extrabold tabular-nums leading-none">80%</span>
            <span id="m-pf" class="font-mono text-[0.75rem] text-[var(--muted-foreground)]" data-tip="pf">P/F 78</span>
          </div>
          <div class="h-4 mt-1"><canvas id="canvas-pleth"></canvas></div>
        </div>

        <!-- PaCO2 + EtCO2 HERO -->
        <div id="card-co2" class="vital-card" data-tip="paco2">
          <div class="flex items-center justify-between text-[0.78rem] text-[var(--muted-foreground)]">
            <span class="font-semibold" data-tip="paco2">PaCO₂</span>
            <span id="delta-co2" class="delta-pill bg-[var(--card)] text-[var(--muted-foreground)]">basal</span>
          </div>
          <div class="flex items-baseline justify-between mt-0.5">
            <span id="m-paco2" class="font-mono text-2xl font-extrabold tabular-nums leading-none">47</span>
            <span id="m-ph" class="font-mono text-[0.75rem] text-[var(--muted-foreground)]" data-tip="ph">pH 7.35</span>
          </div>
          <div class="flex items-center justify-between text-[0.72rem] font-mono mt-1 pt-0.5 border-t border-[var(--card-border)]">
            <span data-tip="etco2">EtCO₂ <strong id="m-etco2" class="text-[var(--foreground)]">42</strong></span>
            <span id="m-co2-grad" class="text-[var(--muted-foreground)]" data-tip="co2grad">Δ 5</span>
          </div>
        </div>
      </div>

      <!-- 2. SHUNT vs DEAD SPACE (VD/VT) + HEMODYNAMICS -->
      <div id="card-shunt-vd" class="vital-card space-y-1.5 shrink-0">
        <div data-tip="shunt">
          <div class="flex items-center justify-between text-[0.78rem]">
            <span class="font-semibold" data-tip="shunt">Shunt (Colapso)</span>
            <div class="flex items-center gap-1.5 font-mono">
              <span id="delta-shunt" class="text-[0.72rem] text-[var(--muted-foreground)]"></span>
              <strong id="m-shunt-eff">46%</strong>
            </div>
          </div>
          <div class="h-2 mt-0.5 rounded-full bg-[var(--card)] overflow-hidden">
            <div id="bar-shunt" class="h-full transition-all duration-200" style="width:46%;background:var(--error)"></div>
          </div>
        </div>

        <div data-tip="vdvt">
          <div class="flex items-center justify-between text-[0.78rem]">
            <span class="font-semibold" data-tip="vdvt">Espacio Muerto (V<sub>D</sub>/V<sub>T</sub>)</span>
            <div class="flex items-center gap-1.5 font-mono">
              <span id="delta-vd" class="text-[0.72rem] text-[var(--muted-foreground)]"></span>
              <strong id="m-vd">40%</strong>
            </div>
          </div>
          <div class="h-2 mt-0.5 rounded-full bg-[var(--card)] overflow-hidden">
            <div id="bar-vd" class="h-full transition-all duration-200" style="width:40%;background:var(--warning)"></div>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-1 pt-1 border-t border-[var(--card-border)] font-mono tabular-nums text-[0.78rem]">
          <div data-tip="map"><span class="text-[var(--muted-foreground)] font-sans">MAP </span><strong id="m-map">86</strong></div>
          <div data-tip="co"><span class="text-[var(--muted-foreground)] font-sans">CO </span><strong id="m-co">5.2</strong></div>
          <div class="text-right" data-tip="tau3"><span class="text-[var(--muted-foreground)] font-sans">3τ </span><strong id="m-3tau-mini">0.9s</strong></div>
        </div>
      </div>

      <!-- 2B. xLung-STYLE COLLAPSIBLE GASOMETRÍA (CON ALERTA DE COLORES) -->
      <div id="gas-live-card" class="vital-card space-y-1.5 shrink-0">
        <div class="flex items-center justify-between gap-1 pb-1 border-b border-[var(--card-border)]">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="text-xs font-bold" data-tip="gas_panel">Gasometría</span>
            <select id="sel-gas-color" class="bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] rounded px-1.5 py-0.5 text-[0.72rem] font-medium cursor-pointer" data-tip="gas_color_mode">
              <option value="color" selected>Con alerta de colores</option>
              <option value="plain">Sin colores</option>
            </select>
          </div>
          <button id="btn-gas-toggle" class="px-1.5 py-0.5 text-xs font-bold rounded border border-[var(--border)] bg-[var(--card)] cursor-pointer" title="Contraer / Expandir">−</button>
        </div>
        <div id="gas-live-body" class="grid grid-cols-2 gap-x-2.5 gap-y-1 text-[0.76rem]">
          <div class="space-y-1">
            <div class="flex items-center justify-between gap-1" data-tip="ph"><span data-tip="ph">pH</span><span id="gl-ph" class="gas-pill gas-ok">7.35</span></div>
            <div class="flex items-center justify-between gap-1" data-tip="paco2"><span data-tip="paco2">PaCO₂</span><span id="gl-paco2" class="gas-pill gas-warn">47</span></div>
            <div class="flex items-center justify-between gap-1" data-tip="gas_hco3"><span data-tip="gas_hco3">HCO₃⁻</span><span id="gl-hco3" class="gas-pill gas-ok">25</span></div>
            <div class="flex items-center justify-between gap-1" data-tip="gas_be"><span data-tip="gas_be">BE</span><span id="gl-be" class="gas-pill gas-ok">0</span></div>
          </div>
          <div class="space-y-1">
            <div class="flex items-center justify-between gap-1" data-tip="gas_pao2_alv"><span data-tip="gas_pao2_alv">PAO₂</span><span id="gl-pao2-alv" class="gas-pill gas-ok">369</span></div>
            <div class="flex items-center justify-between gap-1" data-tip="gas_pao2"><span data-tip="gas_pao2">PaO₂</span><span id="gl-pao2" class="gas-pill gas-err">47</span></div>
            <div class="flex items-center justify-between gap-1" data-tip="gas_aa"><span data-tip="gas_aa">D(A−a)</span><span id="gl-aa" class="gas-pill gas-err">322</span></div>
            <div class="flex items-center justify-between gap-1" data-tip="spo2"><span data-tip="spo2">SaO₂</span><span id="gl-sao2" class="gas-pill gas-err">80</span></div>
          </div>
        </div>
      </div>

      <!-- 3. LIVE CLASSROOM TITRATION TREND <-> PEEP CURVE -->
      <div id="panel-trend" class="relative bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2 flex flex-col gap-1 flex-1 min-h-[120px]" data-tip="trend_box">
        <div class="flex items-center justify-between gap-1 shrink-0">
          <div class="flex items-center gap-0.5 bg-[var(--card)] p-0.5 rounded-md border border-[var(--border)]">
            <button id="rtab-trend" class="seg-btn px-2 py-0.5 text-[0.75rem] font-semibold rounded cursor-pointer" data-active="true" data-tip="rtab_trend">📈 Tendencia</button>
            <button id="rtab-curve" class="seg-btn px-2 py-0.5 text-[0.75rem] font-semibold rounded cursor-pointer" data-active="false" data-tip="rtab_curve">📊 Mapa PEEP</button>
          </div>
          <button id="btn-clear-trend" class="px-1.5 py-0.5 text-[0.72rem] font-medium rounded border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer" data-tip="clear_trend">↺ Limpiar</button>
        </div>

        <div class="flex-1 min-h-[85px] rounded overflow-hidden">
          <canvas id="canvas-right-chart"></canvas>
        </div>

        <div class="flex justify-between text-[0.68rem] font-mono text-[var(--muted-foreground)] shrink-0">
          <span data-tip="spo2"><span class="inline-block w-2 h-0.5 align-middle mr-0.5" style="background:var(--success)"></span>SpO₂</span>
          <span data-tip="paco2"><span class="inline-block w-2 h-0.5 align-middle mr-0.5" style="background:var(--warning)"></span><span id="leg-2">PaCO₂</span></span>
          <span data-tip="peep"><span id="leg-3-swatch" class="inline-block w-2 h-0.5 align-middle mr-0.5" style="background:var(--primary)"></span><span id="leg-3">PEEP</span></span>
          <span data-tip="thresh">Umbral <strong id="lbl-thresh-mini">18</strong></span>
        </div>
      </div>

      <!-- 4. INTERACTIVE STEP-BY-STEP CAUSE -> EFFECT GUIDE -->
      <div id="verdict-card" class="bg-[var(--content)] border border-[var(--border)] rounded-lg p-2 space-y-1 shrink-0" data-tip="verdict">
        <div class="flex items-center justify-between gap-1">
          <div id="phys-title" class="text-xs font-bold text-[var(--warning)] truncate">Hipoxemia por Shunt Alto</div>
          <button id="btn-replay-guide" class="hidden shrink-0 px-1.5 py-0.5 text-[0.72rem] font-bold rounded border border-[var(--primary)] text-[var(--primary)] bg-[var(--card)] cursor-pointer" data-tip="guide">↺ Señalar</button>
        </div>
        <p id="phys-desc" class="text-[0.78rem] leading-snug text-[var(--foreground)]">
          Pulsa <strong>14</strong> o <strong>18</strong> en PEEP a la izquierda: el simulador señalará con flechas ① ② ③ ④ cada cambio en paralelo. Pasa el mouse sobre cualquier sigla para ver qué significa.
        </p>
        <div id="guide-steps" class="hidden space-y-0.5 pt-1 border-t border-[var(--card-border)] text-[0.78rem] leading-tight"></div>
      </div>
    </aside>
  </main>

  <!-- FLOATING HOVER POPOVER TOOLTIP (STARTS WITH SIGLA!) -->
  <div id="hover-popover" class="hidden">
    <div class="flex items-center gap-1.5 mb-1">
      <span id="hp-sigla" class="px-1.5 py-0.5 rounded font-mono text-[0.75rem] font-extrabold bg-[var(--primary)] text-[var(--primary-foreground)] shrink-0"></span>
      <span id="hp-title" class="text-[0.81rem] font-bold text-[var(--primary)] leading-tight"></span>
    </div>
    <div id="hp-body" class="text-[0.78rem] leading-snug text-[var(--foreground)]"></div>
  </div>

<script>
(() => {
  'use strict';

  const CASES = {
    pneumonia_beca: {
      vent: { mode: 'VC', peep: 5, fio2: 60, rr: 16, vt: 420, pi: 15, flow: 50, ti: 1.0, pmax: 42 },
      pat: { ibw: 68, shuntLvl: 75, cst: 30, raw: 10, overdistPeep: 18, recrPot: 1.0, pmus: 0 }
    },
    copd_fr: {
      vent: { mode: 'PC', peep: 5, fio2: 35, rr: 14, vt: 460, pi: 14, flow: 60, ti: 1.0, pmax: 40 },
      pat: { ibw: 68, shuntLvl: 25, cst: 65, raw: 22, overdistPeep: 12, recrPot: 0.25, pmus: 0 }
    },
    ards_nonrecr: {
      vent: { mode: 'VC', peep: 6, fio2: 65, rr: 18, vt: 380, pi: 16, flow: 50, ti: 0.9, pmax: 42 },
      pat: { ibw: 65, shuntLvl: 50, cst: 22, raw: 9, overdistPeep: 12, recrPot: 0.15, pmus: 0 }
    },
    normal_lung: {
      vent: { mode: 'VC', peep: 5, fio2: 30, rr: 12, vt: 460, pi: 10, flow: 45, ti: 1.0, pmax: 38 },
      pat: { ibw: 70, shuntLvl: 0, cst: 65, raw: 7, overdistPeep: 10, recrPot: 0.20, pmus: 0 }
    }
  };

  const state = {
    running: true, skin: 'pb', rightTab: 'trend', windowSec: 10,
    curves: { paw: true, flow: true, capno: true, vol: false, palv: true, pmus: false },
    guideEnabled: true, guide: null, guideSoloTarget: null,
    activeCase: 'pneumonia_beca', confirmMode: false, holdType: null, holdTimer: 0,
    lastAction: null, hoverZone: null,
    vent: { ...CASES.pneumonia_beca.vent },
    pendingVent: { ...CASES.pneumonia_beca.vent },
    pat: { ...CASES.pneumonia_beca.pat, metabBe: 0, altitudeM: 0 },
    baseline: { spo2: 80, paco2: 47, effShunt: 46, vdEff: 0.40 }
  };

  function sao2(pao2, ph, paco2) {
    if (pao2 <= 0.1) return 0;
    const ls = 0.48 * (ph - 7.40) + 0.06 * (Math.log10(40) - Math.log10(Math.max(10, paco2)));
    const ps = pao2 * Math.pow(10, ls);
    return Math.max(0, Math.min(1, 1 / (23400 / (ps * ps * ps + 150 * ps) + 1)));
  }

  function evaluatePeepState(peepTot, v, p, autoPeep = 0, vteDeliveredMl = null) {
    const baseShuntMap = { 0: 4, 25: 22, 50: 38, 75: 50 };
    const baseShunt = baseShuntMap[p.shuntLvl] ?? (4 + p.shuntLvl * 0.62);
    const shuntRecrGain = p.shuntLvl >= 75 ? 0.80 : (p.shuntLvl >= 50 ? 0.68 : (p.shuntLvl >= 25 ? 0.48 : 0.15));
    const maxRecrFrac = shuntRecrGain * p.recrPot;

    const thresh = p.overdistPeep;
    const u = Math.max(0, Math.min(1, (peepTot - 4.0) / Math.max(4.0, thresh - 4.0)));
    const openProgress = Math.pow(u, 0.85);
    const overdistCm = Math.max(0, peepTot - thresh);

    const cEff = Math.max(10, p.cst * Math.max(0.42, 1.0 + 0.22 * openProgress * maxRecrFrac - Math.min(0.58, overdistCm * 0.085)));
    const shuntRecruited = baseShunt * (1.0 - openProgress * maxRecrFrac);
    const effShunt = Math.max(3, Math.min(68, shuntRecruited + overdistCm * 5.2));

    const vtMl = Math.max(110, vteDeliveredMl !== null ? vteDeliveredMl : v.vt);
    const vdAnatFrac = Math.min(0.75, (2.1 * p.ibw) / vtMl);
    const vdAlvBase = p.shuntLvl >= 50 ? 0.06 : 0.03;
    const vdZone1 = Math.min(0.38, overdistCm * 0.052);
    const vdAutoPeep = Math.min(0.32, Math.max(0, autoPeep - 2.5) * 0.045);
    const vdEff = Math.min(0.82, Math.max(0.24, vdAnatFrac + vdAlvBase + vdZone1 + vdAutoPeep));

    const ve = (vtMl / 1000.0) * v.rr;
    const va = Math.max(0.35, ve * (1.0 - vdEff));
    const vco2 = 215 * (p.ibw / 68);
    const paco2 = Math.min(135, Math.max(18, (0.863 * vco2) / va));

    const metabBe = p.metabBe || 0;
    let lo = 6.7, hi = 7.8;
    for (let i = 0; i < 32; i++) {
      const mid = 0.5 * (lo + hi);
      if (0.0301 * paco2 * Math.pow(10, mid - 6.1) < (24.0 + metabBe) - 14.0 * (mid - 7.40)) lo = mid; else hi = mid;
    }
    const ph = 0.5 * (lo + hi);

    const itpStress = Math.max(0, peepTot - 8) * 0.016 + overdistCm * 0.042 + autoPeep * 0.022;
    const co = Math.max(2.0, Math.min(6.2, 5.2 * (1.0 - Math.min(0.58, itpStress))));
    const map = Math.max(42, Math.min(105, (co / 5.2) * 86));
    const hr = Math.round(78 + Math.max(0, 82 - map) * 1.15 + Math.max(0, paco2 - 45) * 0.35);

    // Authentic EtCO2 & PaCO2-EtCO2 gradient: Zona 1 dead space & low CO DROP EtCO2 while PaCO2 climbs!
    const etco2 = Math.max(10, Math.min(paco2 - 2, paco2 * Math.max(0.32, 1 - vdZone1 * 1.65 - vdAutoPeep * 0.95 - 0.09) * Math.pow(co / 5.2, 0.35)));
    const co2Grad = Math.max(2, paco2 - etco2);

    const fio2 = v.fio2 / 100.0;
    const pb = 760 * Math.exp(-(p.altitudeM || 0) / 8400);
    const pAO2 = Math.max(15, fio2 * (pb - 47) - paco2 / 0.8);
    const hb = 14.0;
    const ccO2 = 1.34 * hb * sao2(pAO2, ph, paco2) + 0.0031 * pAO2;
    const avDiff = (vco2 / 0.8) / (co * 10.0);
    const qs = effShunt / 100.0;
    const caO2 = Math.max(2.0, ccO2 - (qs / Math.max(0.08, 1.0 - qs)) * (avDiff * 1.08));
    let oLo = 5, oHi = 650;
    for (let i = 0; i < 34; i++) {
      const mid = 0.5 * (oLo + oHi);
      if (1.34 * hb * sao2(mid, ph, paco2) + 0.0031 * mid < caO2) oLo = mid; else oHi = mid;
    }
    const pao2 = 0.5 * (oLo + oHi);
    const spo2 = Math.round(sao2(pao2, ph, paco2) * 100);
    const pf = pao2 / fio2;

    const overPct = Math.min(85, Math.round(overdistCm * 10.5));
    const collPct = Math.min(90, Math.round(shuntRecruited * 1.15));
    const openPct = Math.max(5, 100 - collPct - overPct);
    return { cEff, effShunt, vdEff, va, ve, paco2, etco2, co2Grad, ph, pao2, spo2, pf, co, map, hr, overdistCm, overPct, collPct, openPct };
  }

  const DT = 0.005, MAX_BUFFER_SEC = 30.0, MAX_SAMPLES = Math.round(MAX_BUFFER_SEC / DT);
  const MAX_TREND = 140;
  const sim = {
    t: 0, animT: 0, breathT: 0, vol: 0, paw: 5, palv: 5, flow: 0, capno: 0, pmusNow: 0,
    vtiAcc: 0, vteAcc: 0, ppeakCycle: 5, pplatCycle: 5, autoPeep: 0, prvcPi: 14,
    m: {
      spo2: 80, pao2: 47, pf: 78, paco2: 47, etco2: 42, co2Grad: 5, ph: 7.35, effShunt: 46, vdEff: 0.40, cEff: 30, va: 4.3, ve: 6.7,
      ppeak: 26, pplat: 19, peeptot: 5, autoPeep: 0, dp: 13.6, vte: 420, ti: 0.5, te: 3.25, tau: 0.3,
      co: 5.2, map: 86, hr: 78, overdistCm: 0, overPct: 0, collPct: 50, openPct: 50
    },
    history: [],
    trend: [],
    rbcs: Array.from({ length: 24 }, (_, i) => ({ lane: i % 3, u: (i / 24) % 1 })),
    hitZones: []
  };

  function pushTrendPoint() {
    sim.trend.push({ t: sim.t, spo2: sim.m.spo2, paco2: sim.m.paco2, peep: state.vent.peep });
    if (sim.trend.length > MAX_TREND) sim.trend.shift();
  }

  function getBreathTiming() {
    const v = state.vent, tCycle = 60.0 / v.rr;
    let ti = v.ti;
    if (v.mode === 'VC') ti = Math.min(tCycle * 0.72, Math.max(0.35, (v.vt / 1000.0) / (v.flow / 60.0)));
    else if (v.mode === 'PSV') ti = Math.min(1.4, Math.max(0.55, tCycle * 0.33));
    else ti = Math.min(tCycle * 0.75, v.ti);
    return { tCycle, ti, te: Math.max(0.22, tCycle - ti) };
  }

  function computeCapnoSample(inInsp, teElapsed, teTotal) {
    const et = sim.m.etco2 || 38;
    if (inInsp) return sim.capno * 0.65; // Phase 0 sharp drop to 0 on inspiration!
    const frac = Math.min(1, teElapsed / Math.max(0.18, teTotal));
    // Phase I: anatomical dead space washout (~12% of expiration)
    if (frac < 0.11) return sim.capno * 0.5;
    // Phase II & III: smooth rise + alveolar plateau (shark-fin slope when Raw is high!)
    const obst = Math.max(0, Math.min(1, (state.pat.raw - 9) / 14));
    const phase3Start = 0.24 + obst * 0.12;
    if (frac < phase3Start) {
      const u = (frac - 0.11) / Math.max(0.05, phase3Start - 0.11);
      const s = u * u * (3 - 2 * u);
      return et * (1 - (0.08 + obst * 0.36)) * s;
    }
    const u3 = (frac - phase3Start) / Math.max(0.1, 1 - phase3Start);
    const baseP3 = 1 - (0.08 + obst * 0.36);
    return et * (baseP3 + (1 - baseP3) * Math.pow(u3, obst > 0.3 ? 0.85 : 0.6));
  }

  function stepPhysics() {
    const v = state.vent, p = state.pat, m = sim.m;
    const C = m.cEff / 1000.0, Rinsp = p.raw, Rexp = p.raw * 1.18 + 2.5;
    m.tau = Rexp * C;
    const { tCycle, ti, te } = getBreathTiming();
    m.ti = ti; m.te = te; sim.t += DT;

    if (state.holdType) {
      state.holdTimer -= DT; sim.flow = 0; sim.palv = v.peep + sim.vol / C; sim.paw = sim.palv; sim.pmusNow = 0;
      if (state.holdType === 'INSP') { m.pplat = sim.palv; sim.capno = 0; }
      else { m.autoPeep = Math.max(0, sim.palv - v.peep); m.peeptot = sim.palv; sim.capno = m.etco2; }
      if (state.holdTimer <= 0) state.holdType = null;
      sim.history.push({ t: sim.t, paw: sim.paw, palv: sim.palv, flow: 0, vol: sim.vol * 1000, capno: sim.capno, pmus: 0, peep: v.peep });
      if (sim.history.length > MAX_SAMPLES) sim.history.shift();
      return;
    }

    sim.breathT += DT;
    if (sim.breathT >= tCycle) {
      const endAlv = v.peep + sim.vol / C;
      sim.autoPeep = Math.max(0, endAlv - v.peep);
      m.ppeak = sim.ppeakCycle; m.pplat = sim.pplatCycle; m.dp = Math.max(0, m.pplat - (v.peep + m.autoPeep));
      if (v.mode === 'PRVC') {
        const err = (v.vt - m.vte) / Math.max(100, v.vt);
        sim.prvcPi = Math.max(5, Math.min(v.pmax - v.peep, sim.prvcPi + err * 3.5));
      }
      sim.breathT -= tCycle; sim.vtiAcc = 0; sim.vteAcc = 0; sim.ppeakCycle = v.peep; sim.pplatCycle = v.peep;
    }

    const inInsp = sim.breathT < ti;
    const pmusNow = (inInsp && p.pmus > 0) ? p.pmus * Math.sin(Math.PI * (sim.breathT / ti)) : 0;
    sim.pmusNow = pmusNow;
    const palvBefore = v.peep + sim.vol / C;

    if (inInsp) {
      if (v.mode === 'VC') {
        const targetFlow = v.flow / 60.0;
        const reqPaw = palvBefore - pmusNow + targetFlow * Rinsp;
        if (reqPaw > v.pmax) { sim.paw = v.pmax; sim.flow = Math.max(0, (sim.paw + pmusNow - palvBefore) / Rinsp); }
        else { sim.paw = reqPaw; sim.flow = targetFlow; }
      } else {
        const pDrive = v.mode === 'PRVC' ? sim.prvcPi : v.pi;
        sim.paw = Math.min(v.pmax, v.peep + pDrive * Math.min(1.0, sim.breathT / 0.10));
        sim.flow = (sim.paw + pmusNow - palvBefore) / Rinsp;
      }
      sim.vol = Math.max(0, sim.vol + sim.flow * DT);
      if (sim.flow > 0) sim.vtiAcc += sim.flow * DT;
      sim.palv = v.peep + sim.vol / C;
      sim.ppeakCycle = Math.max(sim.ppeakCycle, sim.paw);
      sim.pplatCycle = Math.max(sim.pplatCycle, sim.palv);
    } else {
      sim.paw = v.peep; sim.flow = (sim.paw - palvBefore) / Rexp;
      sim.vol = Math.max(0, sim.vol + sim.flow * DT);
      if (sim.flow < 0) sim.vteAcc += (-sim.flow) * DT;
      sim.palv = v.peep + sim.vol / C;
    }
    sim.capno = computeCapnoSample(inInsp, Math.max(0, sim.breathT - ti), te);

    sim.history.push({ t: sim.t, paw: sim.paw, palv: sim.palv, flow: sim.flow * 60, vol: sim.vol * 1000, capno: sim.capno, pmus: -pmusNow, peep: v.peep });
    if (sim.history.length > MAX_SAMPLES) sim.history.shift();
  }

  function updatePhysiology(alpha = 0.40) {
    const v = state.vent, p = state.pat, m = sim.m;
    const { ti, te } = getBreathTiming();
    const C = m.cEff / 1000.0, Rinsp = p.raw, Rexp = p.raw * 1.18 + 2.5;
    const tauInsp = Math.max(0.06, Rinsp * C), tauExp = Math.max(0.08, Rexp * C);
    const a = Math.exp(-ti / tauInsp), b = Math.exp(-te / tauExp);

    let ssAutoPeep = 0, ssVte = v.vt;
    if (v.mode === 'VC') {
      const vtTargetL = v.vt / 1000.0;
      const rawAuto = (vtTargetL / C) * (b / Math.max(0.05, 1 - b));
      const maxAuto = Math.max(0, v.pmax - v.peep - 4);
      ssAutoPeep = Math.min(maxAuto, rawAuto);
      const maxVtL = Math.max(0.12, (v.pmax - v.peep - ssAutoPeep) * C);
      ssVte = Math.min(v.vt, maxVtL * 1000);
    } else {
      const pDrive = v.mode === 'PRVC' ? sim.prvcPi : v.pi;
      const denom = Math.max(0.08, 1 - a * b);
      ssAutoPeep = Math.min(20, (pDrive * (1 - a) * b) / denom);
      ssVte = Math.max(100, (C * pDrive * (1 - a) * (1 - b) / denom) * 1000);
    }

    const lerp = (x, y) => x + alpha * (y - x);
    m.autoPeep = lerp(m.autoPeep, ssAutoPeep);
    m.vte = lerp(m.vte, ssVte);
    m.peeptot = v.peep + m.autoPeep;

    const eq = evaluatePeepState(m.peeptot, v, p, m.autoPeep, m.vte);
    m.cEff = lerp(m.cEff, eq.cEff); m.effShunt = lerp(m.effShunt, eq.effShunt);
    m.vdEff = lerp(m.vdEff, eq.vdEff); m.va = lerp(m.va, eq.va); m.ve = lerp(m.ve, eq.ve);
    m.paco2 = lerp(m.paco2, eq.paco2); m.etco2 = lerp(m.etco2, eq.etco2); m.co2Grad = Math.max(2, m.paco2 - m.etco2);
    m.ph = lerp(m.ph, eq.ph); m.pao2 = lerp(m.pao2, eq.pao2);
    m.spo2 = Math.round(lerp(m.spo2, eq.spo2)); m.pf = m.pao2 / (v.fio2 / 100.0);
    m.co = lerp(m.co, eq.co); m.map = lerp(m.map, eq.map); m.hr = Math.round(lerp(m.hr, eq.hr));
    m.overdistCm = eq.overdistCm; m.overPct = eq.overPct; m.collPct = eq.collPct; m.openPct = eq.openPct;
  }

  function prewarm(sec = 10) {
    sim.history = []; sim.trend = []; sim.t = 0; sim.breathT = 0; sim.vol = 0; sim.vtiAcc = 0; sim.vteAcc = 0;
    sim.autoPeep = 0; sim.m.autoPeep = 0; sim.m.peeptot = state.vent.peep;
    sim.m.cEff = state.pat.cst; sim.m.vte = state.vent.vt;
    sim.prvcPi = Math.max(8, Math.min(26, state.vent.vt / state.pat.cst));
    const steps = Math.round(sec / DT);
    for (let i = 0; i < steps; i++) { stepPhysics(); if (i % 50 === 0) updatePhysiology(0.4); }
    updatePhysiology(0.98);
    state.baseline = { spo2: sim.m.spo2, paco2: Math.round(sim.m.paco2), effShunt: Math.round(sim.m.effShunt), vdEff: sim.m.vdEff };
    for (let k = 0; k < 14; k++) sim.trend.push({ t: sim.t - (14 - k) * 0.5, spo2: sim.m.spo2, paco2: sim.m.paco2, peep: state.vent.peep });
  }

  function getColors() {
    const cs = getComputedStyle(document.documentElement);
    const g = k => cs.getPropertyValue(k).trim();
    return {
      bg: g('--canvas-bg') || g('--content'), card: g('--card'), border: g('--border'), fg: g('--foreground'), muted: g('--muted-foreground'),
      c1: g('--chart-1'), c2: g('--chart-2'), c3: g('--chart-3'), c4: g('--chart-4'),
      primary: g('--primary'), success: g('--success'), warning: g('--warning'), error: g('--error'),
      venous: g('--venous') || '#3b6e8c', arterial: g('--arterial') || '#cf5637'
    };
  }

  function sizeCanvas(canvas, defW = 560, defH = 260) {
    const dpr = window.devicePixelRatio || 1;
    const r = canvas.getBoundingClientRect();
    const w = Math.max(120, Math.round(r.width || defW)), h = Math.max(24, Math.round(r.height || defH));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  /* =====================================================================
     LIVING 60FPS ANATOMICAL LUNG + CAPILLARY RBC SIMULATION (THE CENTERPIECE!)
     ===================================================================== */
  function drawLivingLung(dtAnim) {
    const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-lung'), 620, 290);
    const tc = getColors();
    const m = sim.m, v = state.vent, p = state.pat;
    ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);

    sim.hitZones = [];
    const breathFrac = Math.min(1.2, sim.vol / 0.55); // live breath inflation [0..1.2]
    const peepFrac = Math.min(1.0, m.peeptot / 24);
    const overFrac = Math.min(1.0, m.overdistCm / 6);

    // Advance RBCs along 3 zone capillaries!
    // Zone 0 (Superior): slows drastically when overdistended (Zona 1 capillary crush!)
    // Zone 1 (Medio): steady perfusion, slightly slowed at very high PEEP
    // Zone 2 (Basal): always perfused (gravity!), stays BLUE if collapsed (= SHUNT!)
    const laneSpeeds = [
      Math.max(0.05, 0.36 * (1 - overFrac * 0.88) * (m.co / 5.2)),
      Math.max(0.12, 0.38 * (1 - overFrac * 0.35) * (m.co / 5.2)),
      Math.max(0.18, 0.42 * (m.co / 5.2))
    ];
    for (const rbc of sim.rbcs) {
      rbc.u = (rbc.u + laneSpeeds[rbc.lane] * dtAnim) % 1;
    }

    if (state.skin === 'hamilton') {
      // HAMILTON DYNAMIC LUNG™ FULL-STAGE LIVING VIEW
      const cx = w * 0.33, cy = h * 0.54;
      const lungScale = Math.max(0.72, Math.min(1.24, 0.78 + (m.cEff / 145) + breathFrac * 0.22 + peepFrac * 0.14));
      const trachW = Math.max(11, Math.min(28, 30 - p.raw * 0.72));

      // Trachea & bronchi
      ctx.fillStyle = p.raw >= 16 ? tc.warning : tc.primary;
      ctx.globalAlpha = 0.22;
      drawRoundedRect(ctx, cx - trachW / 2, h * 0.08, trachW, h * 0.22, 5); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = p.raw >= 16 ? tc.warning : tc.primary; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - trachW * 0.25, h * 0.30); ctx.lineTo(cx - 34, h * 0.42);
      ctx.moveTo(cx + trachW * 0.25, h * 0.30); ctx.lineTo(cx + 34, h * 0.42); ctx.stroke();

      // Bilateral elastic lungs with live collapse/overdistension shading
      const rx = 42 * lungScale, ry = 56 * lungScale;
      const lungCol = m.overdistCm > 0.5 ? tc.warning : (m.autoPeep > 3.5 ? tc.warning : (m.collPct > 42 ? tc.error : tc.primary));
      [-1, 1].forEach(side => {
        const lx = cx + side * (rx * 0.98);
        ctx.save();
        ctx.beginPath(); ctx.ellipse(lx, cy, rx, ry, side * 0.08, 0, Math.PI * 2);
        ctx.fillStyle = lungCol; ctx.globalAlpha = 0.16 + breathFrac * 0.10; ctx.fill();
        ctx.globalAlpha = 1; ctx.clip();
        if (window.VM_THEME && window.VM_THEME.drawWatercolorClusters) {
          window.VM_THEME.drawWatercolorClusters(ctx, lx - side * rx * 0.85, cy, side, rx * 1.12, ry * 0.9, m.collPct / 75, overFrac);
        }
        // Basal atelectasis shadow inside lower lobe!
        if (m.collPct > 12) {
          const shH = ry * 2 * (m.collPct / 110);
          ctx.fillStyle = tc.venous; ctx.globalAlpha = 0.34;
          ctx.fillRect(lx - rx - 4, cy + ry - shH, rx * 2 + 8, shH + 4);
        }
        ctx.restore();
        ctx.beginPath(); ctx.ellipse(lx, cy, rx, ry, side * 0.08, 0, Math.PI * 2);
        ctx.strokeStyle = lungCol; ctx.lineWidth = m.overdistCm > 0.5 ? 3.0 : 2.1; ctx.stroke();
        // Overdistension tension ring at apex!
        if (m.overdistCm > 0.5) {
          ctx.beginPath(); ctx.ellipse(lx, cy - ry * 0.45, rx * 0.65, ry * 0.32, 0, 0, Math.PI * 2);
          ctx.strokeStyle = tc.error; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.8; ctx.stroke(); ctx.setLineDash([]);
        }
      });

      // Beating central heart (size tracks CO/MAP, rate tracks HR!)
      const beat = 1 + 0.11 * Math.pow(Math.max(0, Math.sin(sim.animT * (m.hr / 60) * Math.PI * 2)), 4);
      const heartR = Math.max(10, Math.min(20, (10 + (m.co / 5.2) * 8) * beat));
      ctx.beginPath(); ctx.arc(cx, cy + 12, heartR, 0, Math.PI * 2);
      ctx.fillStyle = m.map < 65 ? tc.warning : tc.error; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
      ctx.font = '700 10px ui-monospace, monospace'; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(`${Math.round(m.map)}`, cx, cy + 12);

      // Dynamic Lung telemetry strip under lungs
      ctx.font = '600 11px ui-monospace, monospace'; ctx.fillStyle = tc.fg; ctx.textAlign = 'center';
      ctx.fillText(`C ${Math.round(m.cEff)} · R ${p.raw} · iPEEP ${m.autoPeep.toFixed(1)}`, cx, h - 12);
      sim.hitZones.push({ x: 8, y: 8, w: w * 0.56, h: h - 16, msg: `Pulmón Dinámico Hamilton: tráquea refleja resistencia (Raw ${p.raw}), elasticidad refleja C_eff (${Math.round(m.cEff)}) y corazón refleja precarga/MAP (${Math.round(m.map)} mmHg).` });

      // Right half of Hamilton stage: 3 live micro-zones (Zona 1 / Abiertos / Shunt)
      drawThreeZones(ctx, w * 0.58, 10, w * 0.40, h - 20, tc, breathFrac, overFrac);
      return;
    }

    // PB-980 FULL-STAGE LIVING ANATOMICAL TRACHEA -> BRONCHI -> ALVEOLAR CLUSTERS -> BLOOD VESSEL!
    const airX = 48, zoneX = 96, zoneW = w - zoneX - 10;
    const topY = 24, totalH = h - topY - 8;
    const gap = 7, rowH = (totalH - gap * 2) / 3;

    // 1. HORIZONTAL AIRFLOW BADGE AT TOP-LEFT (clear at a 1-second glance!)
    const isExp = sim.flow < -0.02;
    const airCol = isExp ? tc.success : (p.raw >= 16 ? tc.warning : tc.primary);
    drawRoundedRect(ctx, 6, 3, zoneX - 12, 17, 5);
    ctx.fillStyle = airCol; ctx.globalAlpha = 0.18; ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = airCol; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.font = '700 9.5px ui-monospace, monospace'; ctx.fillStyle = airCol; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(isExp ? '↑ AIRE SALE' : '↓ AIRE ENTRA', 6 + (zoneX - 12) / 2, 11.5);

    // Anatomical Trachea with cartilage rings + 3 Bronchi branching into the 3 lung zones
    const airW = Math.max(12, Math.min(20, 22 - p.raw * 0.45));
    const tracheBot = topY + totalH - rowH * 0.48;
    ctx.fillStyle = airCol; ctx.globalAlpha = 0.14;
    drawRoundedRect(ctx, airX - airW / 2, topY, airW, tracheBot - topY + 6, 6); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = airCol; ctx.lineWidth = 1.8; ctx.stroke();

    ctx.strokeStyle = tc.muted; ctx.globalAlpha = 0.35; ctx.lineWidth = 1;
    for (let ry = topY + 10; ry < tracheBot; ry += 10) {
      ctx.beginPath(); ctx.moveTo(airX - airW / 2 + 2, ry); ctx.lineTo(airX + airW / 2 - 2, ry); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    for (let zi = 0; zi < 3; zi++) {
      const by = topY + zi * (rowH + gap) + rowH * 0.46;
      ctx.strokeStyle = airCol; ctx.lineWidth = 5; ctx.globalAlpha = 0.24;
      ctx.beginPath(); ctx.moveTo(airX + airW / 2, by); ctx.lineTo(zoneX + 2, by); ctx.stroke();
      ctx.globalAlpha = 1; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(airX + airW / 2, by - 2.5); ctx.lineTo(zoneX + 2, by - 2.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(airX + airW / 2, by + 2.5); ctx.lineTo(zoneX + 2, by + 2.5); ctx.stroke();
    }

    const flowNorm = Math.max(-1, Math.min(1, sim.flow / 0.8));
    if (Math.abs(flowNorm) > 0.05) {
      const dir = flowNorm > 0 ? 1 : -1;
      const offset = ((sim.animT * 58 * dir) % 24 + 24) % 24;
      ctx.strokeStyle = dir > 0 ? tc.primary : tc.success; ctx.lineWidth = 2;
      for (let yy = topY + 10 + offset; yy < tracheBot - 4; yy += 24) {
        ctx.beginPath();
        ctx.moveTo(airX - 4, yy - dir * 3.5); ctx.lineTo(airX, yy + dir * 3); ctx.lineTo(airX + 4, yy - dir * 3.5);
        ctx.stroke();
      }
    }
    ctx.font = '600 9px sans-serif'; ctx.fillStyle = tc.muted; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText('Tráquea', airX, tracheBot + 9);
    ctx.fillText(`Raw ${p.raw}`, airX, tracheBot + 19);
    sim.hitZones.push({ x: 0, y: 0, w: zoneX, h, msg: `Tráquea y Bronquios (Raw ${p.raw} cmH₂O/L/s): azul = aire entra (inspiración); verde = aire sale (espiración). ${m.autoPeep > 2 ? '⚠ Flujo espiratorio incompleto → atrapamiento (iPEEP ' + m.autoPeep.toFixed(1) + ').' : 'Vaciado completo.'}` });

    drawThreeZones(ctx, zoneX, topY, zoneW, totalH, tc, breathFrac, overFrac);
  }

  function drawAlveolarCluster(ctx, cx, cy, rBase, openness, pinched, col, fillCol, tc) {
    const collapsed = openness < 0.48;
    const scaleY = collapsed ? 0.42 : 1.0;
    const r = Math.max(4.6, rBase * (0.42 + openness * 0.52));
    const offsets = [[-r * 0.78, r * 0.22], [r * 0.78, r * 0.22], [0, -r * 0.46]];

    ctx.strokeStyle = tc.muted; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - r * 1.65, cy - r * 0.15); ctx.quadraticCurveTo(cx - r * 1.1, cy - r * 0.12, cx - r * 0.6, cy); ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, scaleY);
    ctx.beginPath(); ctx.arc(0, 0, r * 1.54, 0, Math.PI * 2);
    ctx.fillStyle = fillCol; ctx.globalAlpha = collapsed ? 0.10 : 0.14; ctx.fill();
    offsets.forEach(([ox, oy]) => {
      ctx.beginPath(); ctx.arc(ox, oy, r * 0.90, 0, Math.PI * 2);
      ctx.fillStyle = fillCol; ctx.globalAlpha = collapsed ? 0.24 : 0.30; ctx.fill();
      ctx.globalAlpha = 0.88; ctx.strokeStyle = col; ctx.lineWidth = pinched ? 2.1 : 1.45; ctx.stroke();
    });
    if (pinched) {
      ctx.beginPath(); ctx.arc(0, 0, r * 1.68, 0, Math.PI * 2);
      ctx.strokeStyle = tc.error; ctx.globalAlpha = 0.6; ctx.setLineDash([3, 2]); ctx.lineWidth = 1.4; ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 1;
    }
    ctx.restore();

    if (collapsed) {
      ctx.font = '700 8px ui-monospace, monospace'; ctx.fillStyle = tc.error; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('✖ CERRADO', cx, cy + 1);
    } else if (pinched) {
      ctx.font = '700 7.5px ui-monospace, monospace'; ctx.fillStyle = tc.warning; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('⚠ APLASTA', cx, cy);
    }
  }

  function drawThreeZones(ctx, x0, y0, zw, zh, tc, breathFrac, overFrac) {
    const m = sim.m, p = state.pat;
    const gap = 7;
    const rowH = (zh - gap * 2) / 3;

    const basalOpenness = Math.max(0.12, Math.min(1.0, 1.0 - (m.collPct / 72)));
    const midOpenness = Math.max(0.35, Math.min(1.0, 1.0 - Math.max(0, m.collPct - 35) / 70));
    const supStress = overFrac;
    const midStress = Math.max(0, (overFrac - 0.45) / 0.55);

    const zones = [
      {
        idx: 0, name: '1. Zona Superior',
        tag: supStress > 0.12 ? `⛔ SOBREDIST. (aplasta vaso)` : (m.autoPeep > 3.5 ? '⚠ Hiperinflado' : '✓ Abierta'),
        col: supStress > 0.12 ? tc.warning : (m.autoPeep > 3.5 ? tc.warning : tc.success),
        openness: 1.0 + supStress * 0.42 + Math.min(0.25, m.autoPeep * 0.03),
        capPinch: supStress,
        oxygenates: supStress < 0.35,
        vesselTxt: supStress > 0.18 ? '⚠ Vaso aplastado → retiene CO₂ (Esp. muerto)' : 'Azul (sin O₂) → ROJA (con O₂) ✓',
        msg: supStress > 0.12
          ? `Zona Superior SOBREDISTENDIDA (PEEP > ${p.overdistPeep}): el alvéolo aplasta el vaso → sube Espacio Muerto (${Math.round(m.vdEff * 100)}%), sube PaCO₂, cae EtCO₂ y baja MAP (${Math.round(m.map)}).`
          : `Zona Superior abierta y oxigenando. Sube PEEP sobre ${p.overdistPeep} para ver cómo aplasta este vaso.`
      },
      {
        idx: 1, name: '2. Zona Media',
        tag: midStress > 0.25 ? '⚠ Tensión alta' : (midOpenness < 0.6 ? 'Colapso parcial' : '✓ Oxigena bien'),
        col: midStress > 0.25 ? tc.warning : (midOpenness < 0.6 ? tc.error : tc.success),
        openness: midOpenness + midStress * 0.25,
        capPinch: midStress * 0.7,
        oxygenates: midOpenness >= 0.55 && midStress < 0.6,
        vesselTxt: m.paco2 > 54 ? `⚠ Retiene CO₂ (${Math.round(m.paco2)} mmHg)` : 'Azul (sin O₂) → ROJA (con O₂) ✓',
        msg: `Zona Media: intercambio gaseoso principal. ${midOpenness < 0.6 ? 'Parcialmente colapsada; responde a PEEP.' : 'Abierta y oxigenando sangre venosa a arterial.'}`
      },
      {
        idx: 2, name: '3. Bases (Dorsal)',
        tag: basalOpenness < 0.52 ? `✖ CERRADAS · Shunt ${Math.round(m.effShunt)}%` : (basalOpenness < 0.8 ? '↗ Abriendo' : '✓ Reclutadas'),
        col: basalOpenness < 0.52 ? tc.error : (basalOpenness < 0.8 ? tc.primary : tc.success),
        openness: basalOpenness,
        capPinch: 0,
        oxygenates: basalOpenness >= 0.56,
        vesselTxt: basalOpenness < 0.56 ? '✖ Cerrado → sangre sigue AZUL sin O₂ (Shunt)' : 'Azul (sin O₂) → ROJA (con O₂) ✓',
        msg: basalOpenness < 0.52
          ? `Bases CERRADAS (Shunt ${Math.round(m.effShunt)}%): la sangre pasa SIN recibir O₂ (sigue AZUL) → SpO₂ ${m.spo2}%. Sube PEEP para abrirlas.`
          : `Bases ABIERTAS por PEEP: la sangre venosa ahora se oxigena a ROJO brillante (SpO₂ ${m.spo2}%).`
      }
    ];

    const compact = zw < 260;
    zones.forEach((z, zi) => {
      const ry = y0 + zi * (rowH + gap);
      const isHover = state.hoverZone === zi;
      drawRoundedRect(ctx, x0, ry, zw, rowH, 8);
      ctx.fillStyle = tc.card; ctx.fill();
      ctx.strokeStyle = isHover ? tc.primary : (z.capPinch > 0.2 ? tc.warning : (z.openness < 0.52 ? tc.error : tc.border));
      ctx.lineWidth = isHover ? 2 : 1;
      ctx.stroke();

      sim.hitZones.push({ x: x0, y: ry, w: zw, h: rowH, zoneIdx: zi, msg: z.msg });

      ctx.font = '700 10px sans-serif'; ctx.fillStyle = tc.fg; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText(z.name, x0 + 7, ry + 4);
      ctx.font = '700 9.5px ui-monospace, monospace'; ctx.fillStyle = z.col; ctx.textAlign = 'right';
      ctx.fillText(z.tag, x0 + zw - 7, ry + 4);

      const clCount = compact ? 2 : 3;
      const clL = x0 + 20, clR = x0 + zw - 18;
      const alvY = ry + rowH * 0.46;
      const rBase = Math.min(rowH * 0.19, (clR - clL) / (compact ? 10 : 14));
      const dynOpen = z.openness + breathFrac * (z.openness < 0.45 ? 0.08 : 0.20);
      const fillCol = z.openness < 0.48 ? tc.venous : (z.capPinch > 0.15 ? tc.warning : tc.primary);

      ctx.strokeStyle = tc.border; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(x0 + 2, alvY); ctx.lineTo(clR - 14, alvY); ctx.stroke();

      for (let s = 0; s < clCount; s++) {
        const sx = clL + ((s + 0.5) / clCount) * (clR - clL);
        drawAlveolarCluster(ctx, sx, alvY, rBase, dynOpen, z.capPinch > 0.15, z.col, fillCol, tc);
        if (z.oxygenates) {
          const pulseY = (sim.animT * 14 + s * 5) % 8;
          ctx.fillStyle = tc.success; ctx.globalAlpha = 0.85;
          ctx.beginPath(); ctx.arc(sx, alvY + rBase * 1.1 + pulseY * 0.55, 1.7, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      const capY = ry + rowH - 12;
      const capL = x0 + 10, capR = x0 + zw - 10, capMid = (capL + capR) / 2;
      const normalHalf = 5.0, pinchHalf = Math.max(1.2, normalHalf * (1 - z.capPinch * 0.85));
      ctx.beginPath();
      ctx.moveTo(capL, capY - normalHalf); ctx.quadraticCurveTo(capMid, capY - pinchHalf, capR, capY - normalHalf);
      ctx.lineTo(capR, capY + normalHalf); ctx.quadraticCurveTo(capMid, capY + pinchHalf, capL, capY + normalHalf);
      ctx.closePath();

      const grad = ctx.createLinearGradient(capL, capY, capR, capY);
      grad.addColorStop(0, tc.venous); grad.addColorStop(0.45, tc.venous);
      grad.addColorStop(1, z.oxygenates ? tc.arterial : tc.venous);
      ctx.fillStyle = grad; ctx.globalAlpha = 0.34; ctx.fill();
      ctx.globalAlpha = 0.85; ctx.strokeStyle = z.capPinch > 0.25 ? tc.warning : tc.border; ctx.lineWidth = 1.1; ctx.stroke();
      ctx.globalAlpha = 1;

      const laneRbcs = sim.rbcs.filter(r => r.lane === zi);
      for (const rbc of laneRbcs) {
        const rx = capL + rbc.u * (capR - capL);
        const oxy = z.oxygenates && rbc.u > 0.45;
        ctx.beginPath(); ctx.arc(rx, capY, Math.max(2.1, 3.4 - z.capPinch * 1.4), 0, Math.PI * 2);
        ctx.fillStyle = oxy ? tc.arterial : tc.venous; ctx.fill();
      }

      if (!compact) {
        ctx.font = '600 8.8px sans-serif'; ctx.fillStyle = z.oxygenates && z.capPinch < 0.2 ? tc.muted : z.col;
        ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
        ctx.fillText(z.vesselTxt, capR - 2, capY - normalHalf - 1);
      }
    });

    // ON-CANVAS GUIDED ARROW CALLOUT ON THE LIVING LUNG!
    if (isGuideActive() && state.guide.lungCallout) {
      const lc = state.guide.lungCallout;
      const targetRow = lc.zoneIdx ?? 2;
      const targetY = y0 + targetRow * (rowH + gap) + rowH * 0.56;
      const targetX = x0 + zw * 0.48;
      const col = lc.tone === 'err' ? tc.error : (lc.tone === 'warn' ? tc.warning : (lc.tone === 'ok' ? tc.success : tc.primary));
      drawCanvasCallout(ctx, targetX, targetY, lc.text, col, x0 + zw + 8, y0 + zh + 8);
    }
  }

  function isGuideActive() {
    return state.guideEnabled && state.guide && (performance.now() < state.guide.expiresAt || state.guideSoloTarget);
  }

  function drawCanvasCallout(ctx, tx, ty, text, col, maxW, maxH) {
    const bounce = Math.sin(sim.animT * 6.5) * 3.5;
    ctx.save();
    ctx.font = '700 11px sans-serif';
    const textW = Math.min(maxW - 36, ctx.measureText(text).width);
    const boxW = textW + 18, boxH = 22;
    const placeAbove = ty > 44;
    const bx = Math.max(10, Math.min(maxW - boxW - 10, tx - boxW / 2));
    const by = placeAbove ? Math.max(6, ty - boxH - 14 + bounce) : Math.min(maxH - boxH - 6, ty + 14 + bounce);
    const ax = Math.max(bx + 12, Math.min(bx + boxW - 12, tx));
    const ayStart = placeAbove ? by + boxH : by;
    const ayEnd = placeAbove ? Math.min(maxH - 4, ty - 2) : Math.max(4, ty + 2);

    // Pulsing target ring at exact coordinate
    ctx.beginPath(); ctx.arc(tx, ty, 6 + Math.abs(bounce) * 0.6, 0, Math.PI * 2);
    ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.stroke();

    // Pointer line & arrowhead
    ctx.beginPath(); ctx.moveTo(ax, ayStart); ctx.lineTo(tx, ayEnd);
    ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.stroke();
    const ang = Math.atan2(ayEnd - ayStart, tx - ax);
    ctx.beginPath();
    ctx.moveTo(tx, ayEnd);
    ctx.lineTo(tx - 7 * Math.cos(ang - 0.5), ayEnd - 7 * Math.sin(ang - 0.5));
    ctx.lineTo(tx - 7 * Math.cos(ang + 0.5), ayEnd - 7 * Math.sin(ang + 0.5));
    ctx.closePath(); ctx.fillStyle = col; ctx.fill();

    // High-contrast floating callout pill
    drawRoundedRect(ctx, bx, by, boxW, boxH, 6);
    ctx.fillStyle = col; ctx.fill();
    ctx.fillStyle = '#08131d'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + boxW / 2, by + boxH / 2 + 0.5, boxW - 10);
    ctx.restore();
  }

  /* =====================================================================
     LIVE PLETHYSMOGRAPHY SPARKLINE (SpO2 PULSE WAVE!)
     ===================================================================== */
  function drawPleth() {
    const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-pleth'), 120, 22);
    const tc = getColors();
    ctx.clearRect(0, 0, w, h);
    const col = sim.m.spo2 < 88 ? tc.error : (sim.m.spo2 < 93 ? tc.warning : tc.success);
    const freq = (sim.m.hr / 60) * 2.2;
    const amp = Math.max(0.35, Math.min(1.0, sim.m.co / 5.2));
    ctx.beginPath(); ctx.strokeStyle = col; ctx.lineWidth = 1.7;
    for (let x = 0; x <= w; x += 2) {
      const ph = ((x / w) * 3.0 - sim.animT * freq) % 1;
      const p = ph < 0 ? ph + 1 : ph;
      // Classic arterial plethysmogram shape (systolic peak + dicrotic notch)
      const sig = Math.exp(-Math.pow((p - 0.22) / 0.09, 2)) + 0.35 * Math.exp(-Math.pow((p - 0.48) / 0.11, 2));
      const y = h - 3 - sig * amp * (h - 6);
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  /* =====================================================================
     DYNAMIC MULTI-CURVE VENTILATOR MONITOR (PAW + FLOW + CAPNO + VOL + PMUS)
     ===================================================================== */
  function drawWaveforms() {
    const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-wave'), 580, 210);
    const tc = getColors();
    ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);

    const activeTracks = [];
    if (state.curves.paw) activeTracks.push('paw');
    if (state.curves.flow) activeTracks.push('flow');
    if (state.curves.capno) activeTracks.push('capno');
    if (state.curves.vol) activeTracks.push('vol');
    if (state.curves.pmus) activeTracks.push('pmus');
    if (!activeTracks.length) activeTracks.push('paw');

    const padL = 38, padR = 10, padT = 5, padB = 15, gap = activeTracks.length >= 4 ? 4 : 6;
    const plotW = w - padL - padR;
    const availH = h - padT - padB - gap * (activeTracks.length - 1);
    const winSec = state.windowSec || 10;
    const hist = sim.history;
    const tEnd = hist.length ? hist[hist.length - 1].t : winSec;
    const tStart = tEnd - winSec;
    const mapX = t => padL + ((t - tStart) / winSec) * plotW;
    let s0 = 0; while (s0 < hist.length && hist[s0].t < tStart) s0++;
    const step = winSec >= 25 ? 4 : 2;

    const weights = activeTracks.map(k => (k === 'paw' || k === 'flow') ? 1.12 : 0.92);
    const wSum = weights.reduce((a, b) => a + b, 0);
    let yCursor = padT;
    let yPeep = padT + 30, yPeakCoord = padT + 15, yFlowZero = padT + availH * 0.5;

    activeTracks.forEach((tr, ti) => {
      const ph = (availH * weights[ti]) / wSum;
      const y0 = yCursor, y1 = y0 + ph;
      yCursor = y1 + gap;

      ctx.strokeStyle = tc.border; ctx.strokeRect(padL, y0, plotW, ph);
      ctx.font = '9.5px ui-monospace, monospace'; ctx.fillStyle = tc.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';

      if (tr === 'paw') {
        const pMax = Math.max(45, Math.ceil((Math.max(sim.m.ppeak, state.vent.pmax) + 5) / 10) * 10);
        const mapP = val => y1 - (Math.max(0, Math.min(pMax, val)) / pMax) * ph;
        [0, 15, 30, pMax].forEach(tk => {
          const yy = mapP(tk);
          ctx.strokeStyle = tk === 30 ? tc.error : tc.border; ctx.globalAlpha = tk === 30 ? 0.45 : 0.22;
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + plotW, yy); ctx.stroke();
          ctx.globalAlpha = 1; if (ph >= 42 || tk === 0 || tk === pMax) ctx.fillText(tk, padL - 4, yy);
        });
        yPeep = mapP(state.vent.peep); yPeakCoord = mapP(sim.m.ppeak);
        ctx.fillStyle = tc.primary; ctx.globalAlpha = 0.08; ctx.fillRect(padL, yPeep, plotW, y1 - yPeep); ctx.globalAlpha = 1;
        ctx.strokeStyle = tc.primary; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(padL, yPeep); ctx.lineTo(padL + plotW, yPeep); ctx.stroke(); ctx.setLineDash([]);
        ctx.font = '600 10px sans-serif'; ctx.fillStyle = tc.fg; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText(`Presión (cmH₂O) · PEEP ${state.vent.peep}`, padL + 5, y0 + 2);
        if (s0 < hist.length) {
          if (state.curves.palv) {
            ctx.beginPath(); ctx.strokeStyle = tc.muted; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.1;
            for (let i = s0; i < hist.length; i += step) { const x = mapX(hist[i].t), y = mapP(hist[i].palv); i === s0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
            ctx.stroke(); ctx.setLineDash([]);
          }
          ctx.beginPath(); ctx.strokeStyle = tc.c1; ctx.lineWidth = 2.0;
          for (let i = s0; i < hist.length; i += step) { const x = mapX(hist[i].t), y = mapP(hist[i].paw); i === s0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }
      } else if (tr === 'flow') {
        const fMax = 90;
        const mapF = val => y1 - ((Math.max(-fMax, Math.min(fMax, val)) + fMax) / (2 * fMax)) * ph;
        yFlowZero = mapF(0);
        if (sim.m.autoPeep > 1.8) { ctx.fillStyle = tc.warning; ctx.globalAlpha = 0.08; ctx.fillRect(padL, yFlowZero, plotW, y1 - yFlowZero); ctx.globalAlpha = 1; }
        [-80, 0, 80].forEach(tk => {
          const yy = mapF(tk);
          ctx.strokeStyle = tk === 0 ? tc.muted : tc.border; ctx.globalAlpha = tk === 0 ? 0.55 : 0.22;
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + plotW, yy); ctx.stroke();
          ctx.globalAlpha = 1; if (ph >= 40 || tk === 0) ctx.fillText(tk, padL - 4, yy);
        });
        ctx.font = '600 10px sans-serif'; ctx.fillStyle = sim.m.autoPeep > 1.8 ? tc.warning : tc.fg; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText(sim.m.autoPeep > 1.8 ? `Flujo (L/min) · ⚠ NO LLEGA A 0 (iPEEP ${sim.m.autoPeep.toFixed(1)})` : 'Flujo (L/min)', padL + 5, y0 + 2);
        if (s0 < hist.length) {
          ctx.beginPath(); ctx.strokeStyle = sim.m.autoPeep > 1.8 ? tc.warning : tc.c2; ctx.lineWidth = 1.9;
          for (let i = s0; i < hist.length; i += step) { const x = mapX(hist[i].t), y = mapF(hist[i].flow); i === s0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }
      } else if (tr === 'capno') {
        const cMax = Math.max(55, Math.ceil((sim.m.etco2 + 10) / 10) * 10);
        const mapC = val => y1 - (Math.max(0, Math.min(cMax, val)) / cMax) * ph;
        [0, 35, cMax].forEach(tk => {
          const yy = mapC(tk);
          ctx.strokeStyle = tc.border; ctx.globalAlpha = 0.22;
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + plotW, yy); ctx.stroke();
          ctx.globalAlpha = 1; if (ph >= 36 || tk === 0 || tk === cMax) ctx.fillText(tk, padL - 4, yy);
        });
        const shark = state.pat.raw >= 16;
        const gradHigh = sim.m.co2Grad >= 12;
        ctx.font = '600 10px sans-serif'; ctx.fillStyle = gradHigh ? tc.warning : tc.fg; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText(`Capnografía (mmHg) · EtCO₂ ${Math.round(sim.m.etco2)} · Brecha Δ ${Math.round(sim.m.co2Grad)}${shark ? ' · Aleta tiburón' : ''}`, padL + 5, y0 + 2);
        if (s0 < hist.length) {
          ctx.beginPath(); ctx.strokeStyle = tc.fg; ctx.lineWidth = 2.0;
          for (let i = s0; i < hist.length; i += step) { const x = mapX(hist[i].t), y = mapC(hist[i].capno || 0); i === s0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
          // Subtle shaded fill under capnogram
          ctx.lineTo(mapX(hist[hist.length - 1].t), y1); ctx.lineTo(mapX(hist[s0].t), y1); ctx.closePath();
          ctx.fillStyle = tc.fg; ctx.globalAlpha = 0.08; ctx.fill(); ctx.globalAlpha = 1;
        }
      } else if (tr === 'vol') {
        const vMax = Math.max(700, Math.ceil((Math.max(...hist.slice(s0).map(s => s.vol), 500) + 100) / 200) * 200);
        const mapV = val => y1 - (Math.max(0, Math.min(vMax, val)) / vMax) * ph;
        [0, vMax].forEach(tk => ctx.fillText(Math.round(tk), padL - 4, mapV(tk)));
        ctx.font = '600 10px sans-serif'; ctx.fillStyle = tc.fg; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText('Volumen (mL)', padL + 5, y0 + 2);
        if (s0 < hist.length) {
          ctx.beginPath(); ctx.strokeStyle = tc.c3; ctx.lineWidth = 1.9;
          for (let i = s0; i < hist.length; i += step) { const x = mapX(hist[i].t), y = mapV(hist[i].vol); i === s0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }
      } else if (tr === 'pmus') {
        const mapM = val => y0 + (Math.max(0, Math.min(18, -val)) / 18) * ph;
        [0, -10, -18].forEach(tk => { if (ph >= 36 || tk === 0 || tk === -18) ctx.fillText(tk, padL - 4, mapM(tk)); });
        ctx.font = '600 10px sans-serif'; ctx.fillStyle = tc.c5 || tc.primary; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText(`Pmus (cmH₂O) · Esfuerzo ${state.pat.pmus}`, padL + 5, y0 + 2);
        if (s0 < hist.length) {
          ctx.beginPath(); ctx.strokeStyle = tc.c5 || tc.primary; ctx.lineWidth = 1.9;
          for (let i = s0; i < hist.length; i += step) { const x = mapX(hist[i].t), y = mapM(hist[i].pmus || 0); i === s0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }
      }
    });

    // ON-CANVAS GUIDED ARROW CALLOUT DIRECTLY ON PRESSURE OR FLOW WAVEFORM!
    if (isGuideActive() && state.guide.waveCallout) {
      const wc = state.guide.waveCallout;
      const col = wc.tone === 'err' ? tc.error : (wc.tone === 'warn' ? tc.warning : (wc.tone === 'ok' ? tc.success : tc.primary));
      const tx = padL + plotW * 0.68;
      let ty = yPeep;
      if (wc.anchor === 'peak') ty = Math.max(padT + 14, yPeakCoord);
      else if (wc.anchor === 'flow_trap') ty = Math.min(h - 24, yFlowZero + 12);
      else if (wc.anchor === 'flow_zero') ty = yFlowZero;
      drawCanvasCallout(ctx, tx, ty, wc.text, col, w, h);
    }

    ctx.font = '9.5px ui-monospace, monospace'; ctx.fillStyle = tc.muted; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    const tStep = winSec >= 25 ? 5 : (winSec >= 15 ? 3 : 2);
    for (let s = 0; s <= winSec; s += tStep) ctx.fillText(`-${winSec - s}s`, padL + (s / winSec) * plotW, h - 12);
  }

  /* =====================================================================
     LIVE TITRATION TREND <-> PEEP MAP
     ===================================================================== */
  function drawRightChart() {
    const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-right-chart'), 260, 120);
    const tc = getColors();
    ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);
    const padL = 28, padR = 26, padT = 8, padB = 16, pw = w - padL - padR, ph = h - padT - padB;

    if (state.rightTab === 'trend') {
      const mapSpo2 = s => padT + ph - ((Math.max(50, Math.min(100, s)) - 50) / 50) * ph;
      const mapCo2 = c => padT + ph - ((Math.max(20, Math.min(120, c)) - 20) / 100) * ph;
      const mapPeep = p => padT + ph - (Math.max(0, Math.min(26, p)) / 26) * ph;

      ctx.strokeStyle = tc.border; ctx.strokeRect(padL, padT, pw, ph);
      ctx.font = '9px ui-monospace, monospace'; ctx.textBaseline = 'middle';
      ctx.fillStyle = tc.success; ctx.textAlign = 'right';
      [60, 80, 100].forEach(tk => {
        const y = mapSpo2(tk);
        ctx.strokeStyle = tc.border; ctx.globalAlpha = 0.22; ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + pw, y); ctx.stroke();
        ctx.globalAlpha = 1; ctx.fillText(tk, padL - 3, y);
      });
      ctx.fillStyle = tc.warning; ctx.textAlign = 'left';
      [30, 60, 100].forEach(tk => ctx.fillText(tk, padL + pw + 3, mapCo2(tk)));

      const tr = sim.trend;
      if (tr.length > 1) {
        const mapX = i => padL + (i / Math.max(1, tr.length - 1)) * pw;
        ctx.beginPath();
        tr.forEach((pt, i) => { const x = mapX(i), y = mapPeep(pt.peep); if (i === 0) ctx.moveTo(x, padT + ph); ctx.lineTo(x, y); });
        ctx.lineTo(mapX(tr.length - 1), padT + ph); ctx.closePath();
        ctx.fillStyle = tc.primary; ctx.globalAlpha = 0.13; ctx.fill(); ctx.globalAlpha = 1;
        ctx.beginPath(); ctx.strokeStyle = tc.primary; ctx.setLineDash([3, 2]); ctx.lineWidth = 1.4;
        tr.forEach((pt, i) => i === 0 ? ctx.moveTo(mapX(i), mapPeep(pt.peep)) : ctx.lineTo(mapX(i), mapPeep(pt.peep)));
        ctx.stroke(); ctx.setLineDash([]);

        ctx.beginPath(); ctx.strokeStyle = tc.warning; ctx.lineWidth = 2.0;
        tr.forEach((pt, i) => i === 0 ? ctx.moveTo(mapX(i), mapCo2(pt.paco2)) : ctx.lineTo(mapX(i), mapCo2(pt.paco2)));
        ctx.stroke();

        ctx.beginPath(); ctx.strokeStyle = tc.success; ctx.lineWidth = 2.4;
        tr.forEach((pt, i) => i === 0 ? ctx.moveTo(mapX(i), mapSpo2(pt.spo2)) : ctx.lineTo(mapX(i), mapSpo2(pt.spo2)));
        ctx.stroke();

        const last = tr[tr.length - 1], lx = mapX(tr.length - 1);
        ctx.beginPath(); ctx.arc(lx, mapSpo2(last.spo2), 3.6, 0, Math.PI * 2); ctx.fillStyle = tc.success; ctx.fill();
        ctx.beginPath(); ctx.arc(lx, mapCo2(last.paco2), 3.6, 0, Math.PI * 2); ctx.fillStyle = tc.warning; ctx.fill();
      }
      ctx.font = '9px sans-serif'; ctx.fillStyle = tc.muted; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText('Evolución en vivo →', padL + pw / 2, padT + ph + 3);
    } else {
      const mapX = pp => padL + (pp / 26) * pw;
      const mapY = pct => padT + ph - ((Math.max(20, Math.min(100, pct)) - 20) / 80) * ph;
      const xThr = mapX(state.pat.overdistPeep);
      ctx.fillStyle = tc.error; ctx.globalAlpha = 0.10; ctx.fillRect(xThr, padT, padL + pw - xThr, ph);
      ctx.globalAlpha = 0.85; ctx.strokeStyle = tc.error; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(xThr, padT); ctx.lineTo(xThr, padT + ph); ctx.stroke(); ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      ctx.strokeStyle = tc.border; ctx.strokeRect(padL, padT, pw, ph);
      ctx.font = '9px ui-monospace, monospace'; ctx.fillStyle = tc.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      [30, 60, 80, 100].forEach(tk => ctx.fillText(tk, padL - 3, mapY(tk)));
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      [0, 6, 12, 18, 24].forEach(tk => ctx.fillText(tk, mapX(tk), padT + ph + 3));

      const pts = [];
      for (let pp = 0; pp <= 26; pp++) pts.push({ pp, ...evaluatePeepState(pp, state.vent, state.pat, 0, sim.m.vte) });
      ctx.beginPath(); ctx.strokeStyle = tc.success; ctx.lineWidth = 2.1;
      pts.forEach((pt, i) => i === 0 ? ctx.moveTo(mapX(pt.pp), mapY(pt.spo2)) : ctx.lineTo(mapX(pt.pp), mapY(pt.spo2)));
      ctx.stroke();
      ctx.beginPath(); ctx.strokeStyle = tc.warning; ctx.lineWidth = 1.9;
      pts.forEach((pt, i) => i === 0 ? ctx.moveTo(mapX(pt.pp), mapY(pt.vdEff * 100)) : ctx.lineTo(mapX(pt.pp), mapY(pt.vdEff * 100)));
      ctx.stroke();

      const curX = mapX(Math.min(26, sim.m.peeptot));
      ctx.beginPath(); ctx.arc(curX, mapY(sim.m.spo2), 4.5, 0, Math.PI * 2); ctx.fillStyle = tc.success; ctx.fill(); ctx.strokeStyle = tc.fg; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.beginPath(); ctx.arc(curX, mapY(sim.m.vdEff * 100), 4, 0, Math.PI * 2); ctx.fillStyle = tc.warning; ctx.fill(); ctx.stroke();
    }
  }

  function updateRightLegend() {
    const isTrend = state.rightTab === 'trend';
    document.getElementById('leg-2').textContent = isTrend ? 'PaCO₂' : 'VD/VT';
    document.getElementById('leg-3').textContent = isTrend ? 'PEEP' : 'Zona 1';
    document.getElementById('leg-3-swatch').style.background = isTrend ? 'var(--primary)' : 'var(--error)';
  }

  function applySkin(skin) {
    state.skin = skin;
    const isHam = skin === 'hamilton';
    document.documentElement.classList.toggle('skin-hamilton', isHam);
    document.getElementById('skin-pb').dataset.active = isHam ? 'false' : 'true';
    document.getElementById('skin-ham').dataset.active = isHam ? 'true' : 'false';

    document.getElementById('mbtn-vc').textContent = isHam ? '(S)CMV' : 'A/C VC';
    document.getElementById('mbtn-pc').textContent = isHam ? 'P-CMV' : 'A/C PC';
    document.getElementById('mbtn-prvc').textContent = isHam ? 'APVcmv' : 'VC+';
    document.getElementById('mbtn-psv').textContent = isHam ? 'SPONT' : 'PSV';
    document.getElementById('lbl-fio2').textContent = isHam ? 'Oxígeno' : 'FiO₂';
    document.getElementById('lbl-rr').textContent = isHam ? 'Frec. (Rate)' : 'Frecuencia (FR)';
    document.getElementById('lbl-pi').textContent = isHam ? 'Pcontrol / Psop' : 'Presión (Pᵢ / PS)';
    document.getElementById('lbl-confirm').textContent = isHam ? 'Confirmar cambios (Hamilton)' : 'Confirmar cambios PB-980 ("Aceptar")';
    document.getElementById('lung-stage-title').textContent = isHam ? 'Pulmón Dinámico (Hamilton) y Zonas' : 'Pulmón Vivo y Microcirculación';

    drawLivingLung(0); drawWaveforms(); drawRightChart();
  }

  function setDelta(id, diff, unit, goodWhenPositive) {
    const el = document.getElementById(id); if (!el) return;
    if (Math.abs(diff) < 1) {
      el.textContent = 'basal';
      el.style.color = 'var(--muted-foreground)';
      return;
    }
    const sign = diff > 0 ? '+' : '';
    const arrow = diff > 0 ? '↑' : '↓';
    el.textContent = `${sign}${Math.round(diff)}${unit} ${arrow}`;
    const isGood = goodWhenPositive ? diff > 0 : diff < 0;
    el.style.color = isGood ? 'var(--success)' : 'var(--error)';
  }

  function updateUI() {
    const m = sim.m, v = state.vent, p = state.pat, b = state.baseline;
    const setCol = (id, txt, lvl) => {
      const el = document.getElementById(id); if (!el) return;
      el.textContent = txt;
      el.style.color = lvl === 'err' ? 'var(--error)' : (lvl === 'warn' ? 'var(--warning)' : (lvl === 'ok' ? 'var(--success)' : 'var(--foreground)'));
    };

    // Hero Vitals + live delta chips!
    const spo2Lvl = m.spo2 < 88 ? 'err' : (m.spo2 < 93 ? 'warn' : 'ok');
    setCol('m-spo2', `${m.spo2}%`, spo2Lvl);
    document.getElementById('card-spo2').style.borderColor = spo2Lvl === 'err' ? 'var(--error)' : (spo2Lvl === 'ok' ? 'var(--success)' : 'var(--card-border)');
    document.getElementById('m-pf').textContent = `P/F ${Math.round(m.pf)}`;
    setDelta('delta-spo2', m.spo2 - b.spo2, '%', true);

    const co2Lvl = m.paco2 > 50 ? 'err' : (m.paco2 > 45 || m.paco2 < 32 ? 'warn' : 'ok');
    setCol('m-paco2', `${Math.round(m.paco2)}`, co2Lvl);
    document.getElementById('card-co2').style.borderColor = co2Lvl === 'err' ? 'var(--error)' : 'var(--card-border)';
    document.getElementById('m-ph').textContent = `pH ${m.ph.toFixed(2)}`;
    setDelta('delta-co2', Math.round(m.paco2) - b.paco2, '', false);
    const etco2Val = Math.round(m.etco2 || 0);
    const gradVal = Math.round(m.co2Grad || 0);
    const gradLvl = gradVal >= 15 ? 'err' : (gradVal >= 10 ? 'warn' : 'ok');
    document.getElementById('m-etco2').textContent = `${etco2Val}`;
    setCol('m-co2-grad', `Δ ${gradVal}`, gradLvl);

    // Live Color-Alert Gasometry Pills (xLung-style)
    const pbNow = 760 * Math.pow(1 - 2.25577e-5 * (p.alt || 0), 5.25588);
    const pAO2Now = Math.max(12, (v.fio2 / 100) * (pbNow - 47) - m.paco2 / 0.8);
    const aaNow = Math.max(0, pAO2Now - m.pao2);
    const hco3Now = 0.0301 * m.paco2 * Math.pow(10, m.ph - 6.1);
    const beNow = p.metab || 0;
    const gasColorMode = document.getElementById('sel-gas-color')?.value || 'color';
    const setGasPill = (id, txt, lvl) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = txt;
      el.className = 'gas-pill ' + (gasColorMode === 'plain' ? 'gas-plain' : (lvl === 'err' ? 'gas-err' : (lvl === 'warn' ? 'gas-warn' : 'gas-ok')));
    };
    setGasPill('gl-ph', m.ph.toFixed(2), (m.ph < 7.25 || m.ph > 7.55) ? 'err' : ((m.ph < 7.35 || m.ph > 7.45) ? 'warn' : 'ok'));
    setGasPill('gl-paco2', `${Math.round(m.paco2)}`, (m.paco2 < 25 || m.paco2 > 55) ? 'err' : ((m.paco2 < 35 || m.paco2 > 45) ? 'warn' : 'ok'));
    setGasPill('gl-hco3', `${Math.round(hco3Now)}`, (hco3Now < 18 || hco3Now > 30) ? 'err' : ((hco3Now < 22 || hco3Now > 26) ? 'warn' : 'ok'));
    setGasPill('gl-be', `${Math.round(beNow) > 0 ? '+' : ''}${Math.round(beNow)}`, Math.abs(beNow) > 6 ? 'err' : (Math.abs(beNow) > 2 ? 'warn' : 'ok'));
    setGasPill('gl-pao2-alv', `${Math.round(pAO2Now)}`, pAO2Now < 60 ? 'err' : (pAO2Now < 90 ? 'warn' : 'ok'));
    setGasPill('gl-pao2', `${Math.round(m.pao2)}`, m.pao2 < 60 ? 'err' : ((m.pao2 < 75 || m.pao2 > 130) ? 'warn' : 'ok'));
    setGasPill('gl-aa', `${Math.round(aaNow)}`, aaNow > 60 ? 'err' : (aaNow > 20 ? 'warn' : 'ok'));
    setGasPill('gl-sao2', `${Math.round(m.spo2)}`, m.spo2 < 88 ? 'err' : (m.spo2 < 92 ? 'warn' : 'ok'));

    const shuntR = Math.round(m.effShunt);
    setCol('m-shunt-eff', `${shuntR}%`, shuntR > 30 ? 'err' : (shuntR > 16 ? 'warn' : 'ok'));
    document.getElementById('bar-shunt').style.width = `${Math.min(100, shuntR * 1.4)}%`;
    document.getElementById('bar-shunt').style.background = shuntR > 30 ? 'var(--error)' : (shuntR > 16 ? 'var(--warning)' : 'var(--success)');
    setDelta('delta-shunt', shuntR - b.effShunt, '%', false);

    const vdPct = Math.round(m.vdEff * 100);
    setCol('m-vd', `${vdPct}%`, vdPct >= 52 ? 'err' : (vdPct >= 43 ? 'warn' : 'ok'));
    document.getElementById('bar-vd').style.width = `${Math.min(100, vdPct)}%`;
    document.getElementById('bar-vd').style.background = vdPct >= 52 ? 'var(--error)' : (vdPct >= 43 ? 'var(--warning)' : 'var(--success)');
    setDelta('delta-vd', vdPct - Math.round(b.vdEff * 100), '%', false);

    setCol('m-ppeak', `${Math.round(m.ppeak)}`, m.ppeak >= v.pmax - 1 ? 'err' : 'fg');
    document.getElementById('m-pplat').textContent = `${Math.round(m.pplat)}`;
    setCol('m-dp', `${m.dp.toFixed(1)}`, m.dp > 15 ? 'err' : 'ok');
    setCol('m-ipeep', `${m.autoPeep.toFixed(1)}`, m.autoPeep > 2.5 ? 'err' : 'fg');
    setCol('m-vte', `${Math.round(m.vte)}`, m.vte < 260 ? 'err' : 'fg');
    const ieRatio = m.te >= m.ti ? `1:${(m.te / m.ti).toFixed(1)}` : `${(m.ti / m.te).toFixed(1)}:1`;
    setCol('m-ie', ieRatio, m.te < m.tau * 2.6 ? 'err' : 'fg');

    setCol('m-map', `${Math.round(m.map)}`, m.map < 65 ? 'err' : (m.map < 72 ? 'warn' : 'ok'));
    document.getElementById('m-co').textContent = m.co.toFixed(1);
    document.getElementById('m-3tau-mini').textContent = `${(m.tau * 3).toFixed(1)}s`;
    document.getElementById('lbl-thresh-mini').textContent = p.overdistPeep;

    const ho = document.getElementById('hold-overlay');
    if (state.holdType) {
      ho.classList.remove('hidden');
      ho.textContent = state.holdType === 'INSP'
        ? `PAUSA INSP → Pplat ${m.pplat.toFixed(1)} · ΔP ${(m.pplat - m.peeptot).toFixed(1)}`
        : `PAUSA ESP → PEEPtot ${m.peeptot.toFixed(1)} · iPEEP ${m.autoPeep.toFixed(1)}`;
    } else ho.classList.add('hidden');

    const alarms = [];
    if (m.spo2 < 88) alarms.push(`SpO₂ ${m.spo2}%`);
    if (m.overdistCm > 0.5) alarms.push(`SOBREDIST. >${p.overdistPeep}`);
    if (m.paco2 > 52) alarms.push(`CO₂ ${Math.round(m.paco2)}`);
    if (m.autoPeep > 3.5) alarms.push(`iPEEP ${m.autoPeep.toFixed(1)}`);
    if (m.map < 65) alarms.push(`MAP ${Math.round(m.map)}`);
    const ab = document.getElementById('alarm-banner');
    if (alarms.length) { ab.textContent = `⚠ ${alarms.slice(0, 2).join(' · ')}`; ab.style.borderColor = 'var(--error)'; ab.style.color = 'var(--error)'; }
    else { ab.textContent = '✓ Estable'; ab.style.borderColor = 'var(--success)'; ab.style.color = 'var(--success)'; }

    const pt = document.getElementById('phys-title'), pd = document.getElementById('phys-desc'), ap = document.getElementById('alv-state-pill');
    const vc = document.getElementById('verdict-card');
    if (m.autoPeep > 3.0 && m.paco2 > 48) {
      ap.textContent = `Atrapamiento (iPEEP ${m.autoPeep.toFixed(1)})`; ap.style.color = 'var(--error)';
    } else if (m.overdistCm > 0.5) {
      ap.textContent = 'Zona 1 · Capilares aplastados'; ap.style.color = 'var(--warning)';
    } else if (m.effShunt > 30 && m.spo2 < 90) {
      ap.textContent = 'Colapso basal'; ap.style.color = 'var(--error)';
    } else {
      ap.textContent = 'Reclutado · Hematosis óptima'; ap.style.color = 'var(--success)';
    }

    // If a live step-by-step guide is showing, keep its numbered walkthrough visible; otherwise show status verdict!
    if (!(state.guideEnabled && state.guide)) {
      document.getElementById('guide-steps').classList.add('hidden');
      document.getElementById('btn-replay-guide').classList.add('hidden');
      pd.classList.remove('hidden');
      if (m.autoPeep > 3.0 && m.paco2 > 48) {
        pt.textContent = '⚠ FR muy alta → Atrapamiento y Retención CO₂'; pt.style.color = 'var(--error)'; vc.style.borderColor = 'var(--error)';
        pd.textContent = `Te (${m.te.toFixed(1)}s) < 3τ (${(m.tau * 3).toFixed(1)}s): el flujo no alcanza a llegar a 0, cae VTe (${Math.round(m.vte)} mL) y PaCO₂ sube a ${Math.round(m.paco2)}. Baja la FR.`;
      } else if (m.overdistCm > 0.5) {
        pt.textContent = `⛔ Sobredistensión (PEEP ${v.peep} > umbral ${p.overdistPeep})`; pt.style.color = 'var(--error)'; vc.style.borderColor = 'var(--error)';
        pd.textContent = `Mira la Zona Superior: los alvéolos aplastan el capilar → ↑VD/VT (${vdPct}%), ↑PaCO₂ (${Math.round(m.paco2)}), ↓MAP (${Math.round(m.map)}) y cae SpO₂ (${m.spo2}%).`;
      } else if (m.effShunt > 30 && m.spo2 < 90) {
        pt.textContent = `Hipoxemia por Colapso Basal (Shunt ${shuntR}%)`; pt.style.color = 'var(--warning)'; vc.style.borderColor = 'var(--warning)';
        pd.textContent = `Pulsa 14 o 18 en PEEP a la izquierda: el simulador señalará con flechas ① ② ③ ④ cada cambio en paralelo.`;
      } else {
        pt.textContent = `✓ Reclutamiento Óptimo (PEEP ${v.peep} ≤ ${p.overdistPeep})`; pt.style.color = 'var(--success)'; vc.style.borderColor = 'var(--success)';
        pd.textContent = `Alvéolos basales abiertos: Shunt ${shuntR}%, SpO₂ ${m.spo2}%. Prueba pulsar PEEP 22 para ver el quiebre señalado en vivo.`;
      }
    }
  }

  /* =====================================================================
     LIVE GUIDED SPOTLIGHT ENGINE ("A PRUEBA DE WEONES")
     ===================================================================== */
  const SPOT_TARGETS = ['panel-wave', 'panel-lung', 'card-spo2', 'card-co2', 'card-shunt-vd', 'panel-trend'];
  const TONE_VAR = { primary: 'var(--primary)', ok: 'var(--success)', warn: 'var(--warning)', err: 'var(--error)' };
  const NUM_ICONS = ['①', '②', '③', '④', '⑤'];

  function clearSpotlights() {
    SPOT_TARGETS.forEach(id => {
      const el = document.getElementById(id); if (!el) return;
      el.classList.remove('spot-active');
      el.style.removeProperty('--spot-col');
      const old = el.querySelector?.('.spot-badge');
      if (old) old.remove();
    });
  }

  function applySpotlights() {
    clearSpotlights();
    if (!isGuideActive()) return;
    const steps = state.guide.steps || [];
    steps.forEach(st => {
      if (state.guideSoloTarget && state.guideSoloTarget !== st.targetId) return;
      const el = document.getElementById(st.targetId); if (!el) return;
      const col = TONE_VAR[st.tone] || 'var(--primary)';
      el.classList.add('spot-active');
      el.style.setProperty('--spot-col', col);
      if (document.createElement) {
        const b = document.createElement('span');
        b.className = 'spot-badge';
        b.textContent = `${st.num} ${st.badge}`;
        b.style.setProperty('--spot-col', col);
        el.appendChild(b);
      }
    });
  }

  function renderGuideCard() {
    const g = state.guide;
    const pt = document.getElementById('phys-title'), pd = document.getElementById('phys-desc');
    const vc = document.getElementById('verdict-card'), list = document.getElementById('guide-steps');
    const replayBtn = document.getElementById('btn-replay-guide');
    if (!state.guideEnabled || !g) {
      list.classList.add('hidden'); replayBtn.classList.add('hidden'); pd.classList.remove('hidden');
      clearSpotlights();
      return;
    }
    const col = TONE_VAR[g.tone] || 'var(--primary)';
    pt.textContent = g.title; pt.style.color = col; vc.style.borderColor = col;
    pd.classList.add('hidden');
    replayBtn.classList.remove('hidden');
    list.classList.remove('hidden');

    if (document.createElement) {
      list.innerHTML = '';
      g.steps.forEach(st => {
        const row = document.createElement('div');
        row.className = 'guide-step-row';
        const sCol = TONE_VAR[st.tone] || 'var(--primary)';
        row.innerHTML = `<span class="font-mono font-extrabold shrink-0" style="color:${sCol}">${st.num}</span><span><strong style="color:${sCol}">${st.where}:</strong> ${st.text}</span>`;
        row.addEventListener('mouseenter', () => { state.guideSoloTarget = st.targetId; state.guide.expiresAt = performance.now() + 12000; applySpotlights(); drawLivingLung(0); drawWaveforms(); });
        row.addEventListener('mouseleave', () => { state.guideSoloTarget = null; applySpotlights(); });
        row.addEventListener('click', () => {
          state.guideSoloTarget = (state.guideSoloTarget === st.targetId) ? null : st.targetId;
          state.guide.expiresAt = performance.now() + 12000;
          applySpotlights(); drawLivingLung(0); drawWaveforms();
        });
        list.appendChild(row);
      });
    }
    applySpotlights();
  }

  function triggerGuide(key, prevVal, newVal) {
    if (!state.guideEnabled) return;
    const m = sim.m, v = state.vent, p = state.pat;
    const vdPct = Math.round(m.vdEff * 100), shuntR = Math.round(m.effShunt);
    let title = '', tone = 'primary', waveCallout = null, lungCallout = null, steps = [];

    if (key === 'peep') {
      const up = newVal > prevVal;
      if (m.overdistCm > 0.5) {
        title = `⛔ PEEP ${prevVal} → ${newVal} (¡Pasaste umbral ${p.overdistPeep}!)`;
        tone = 'err';
        waveCallout = { anchor: 'peak', tone: 'err', text: `① ↑ Sube Ppico (${Math.round(m.ppeak)}) sin abrir más pulmón` };
        lungCallout = { zoneIdx: 0, tone: 'err', text: `② ¡MIRA! Alvéolo aplasta el capilar (Zona 1)` };
        steps = [
          { num: '①', targetId: 'panel-wave', badge: 'MIRA PRESIÓN', tone: 'err', where: 'Curva Presión', text: `Sube base PEEP a ${newVal} y dispara Ppico (${Math.round(m.ppeak)}) sin ganar alvéolos.` },
          { num: '②', targetId: 'panel-lung', badge: 'ZONA SUPERIOR', tone: 'err', where: 'Pulmón Vivo', text: `Los alvéolos superiores se sobredistienden y aplastan el capilar.` },
          { num: '③', targetId: 'card-co2', badge: 'SUBE CO₂', tone: 'err', where: 'Monitor CO₂/Capno', text: `Espacio muerto (VD/VT ${vdPct}%): sube PaCO₂ (${Math.round(m.paco2)}), CAE EtCO₂ (${Math.round(m.etco2)}) → brecha Δ ${Math.round(m.co2Grad)} mmHg y cae MAP (${Math.round(m.map)}).` },
          { num: '④', targetId: 'card-spo2', badge: 'CAE SpO₂', tone: 'err', where: 'SpO₂ y Tendencia', text: `Al colapsar capilares cae SpO₂ a ${m.spo2}%. Baja PEEP ≤ ${p.overdistPeep}.` }
        ];
      } else if (up) {
        title = `↑ Subiste PEEP (${prevVal} → ${newVal} cmH₂O)`;
        tone = 'ok';
        waveCallout = { anchor: 'peep', tone: 'primary', text: `① ↑ Aquí subió la base de PEEP (${newVal})` };
        lungCallout = { zoneIdx: 2, tone: 'ok', text: `② ¡MIRA! Alvéolos basales se abren → sangre roja` };
        steps = [
          { num: '①', targetId: 'panel-wave', badge: 'MIRA PRESIÓN', tone: 'primary', where: 'Curva Presión', text: `Sube la línea punteada de PEEP a ${newVal} y arrastra Ppico/Pplat hacia arriba.` },
          { num: '②', targetId: 'panel-lung', badge: 'ZONA BASAL', tone: 'ok', where: 'Pulmón Vivo', text: `Se reclutan alvéolos basales: la sangre venosa (azul) se oxigena a rojo.` },
          { num: '③', targetId: 'card-spo2', badge: 'SUBE SpO₂', tone: 'ok', where: 'SpO₂ y Shunt', text: `Baja el Shunt solo (${shuntR}%) y sube SpO₂ a ${m.spo2}% sin tocar nada más.` },
          { num: '④', targetId: 'panel-trend', badge: 'MIRA ESCALÓN', tone: 'primary', where: 'Tendencia', text: `Ve el escalón de PEEP subiendo en paralelo con la línea verde de SpO₂.` }
        ];
      } else {
        const relieved = prevVal > p.overdistPeep && newVal <= p.overdistPeep;
        title = relieved ? `✓ Bajaste PEEP (${prevVal} → ${newVal}): fin sobredistensión` : `↓ Bajaste PEEP (${prevVal} → ${newVal} cmH₂O)`;
        tone = relieved ? 'ok' : 'warn';
        waveCallout = { anchor: 'peep', tone: relieved ? 'ok' : 'warn', text: `① ↓ Baja base PEEP (${newVal}) y Ppico` };
        lungCallout = { zoneIdx: relieved ? 0 : 2, tone: relieved ? 'ok' : 'warn', text: relieved ? `② Capilar liberado en Zona Superior ✓` : `② Riesgo de colapso en Zona Basal` };
        steps = relieved ? [
          { num: '①', targetId: 'panel-wave', badge: 'BAJA PRESIÓN', tone: 'ok', where: 'Curva Presión', text: `Baja la base de PEEP a ${newVal} y alivia Ppico/Pplat.` },
          { num: '②', targetId: 'panel-lung', badge: 'CAPILAR LIBRE', tone: 'ok', where: 'Pulmón Vivo', text: `Se descomprimen los capilares de la Zona Superior.` },
          { num: '③', targetId: 'card-co2', badge: 'BAJA CO₂', tone: 'ok', where: 'CO₂ · SpO₂ · MAP', text: `Baja VD/VT (${vdPct}%), baja PaCO₂ (${Math.round(m.paco2)}), sube MAP (${Math.round(m.map)}) y mejora SpO₂ (${m.spo2}%).` }
        ] : [
          { num: '①', targetId: 'panel-wave', badge: 'BAJA PRESIÓN', tone: 'warn', where: 'Curva Presión', text: `Baja la línea basal de PEEP a ${newVal} cmH₂O.` },
          { num: '②', targetId: 'panel-lung', badge: 'ZONA BASAL', tone: 'warn', where: 'Pulmón Vivo', text: `Menor soporte basal → pueden cerrarse alvéolos (Shunt ${shuntR}%).` },
          { num: '③', targetId: 'card-spo2', badge: 'VIGILA SpO₂', tone: 'warn', where: 'Monitor SpO₂', text: `Observa si la SpO₂ (${m.spo2}%) cae al perder reclutamiento.` }
        ];
      }
    } else if (key === 'rr') {
      const up = newVal > prevVal;
      if (m.autoPeep > 3.0) {
        title = `⚠ FR ${prevVal} → ${newVal}/min: ¡ATRAPAMIENTO (Auto-PEEP)!`;
        tone = 'err';
        waveCallout = { anchor: 'flow_trap', tone: 'err', text: `① ¡MIRA! Flujo NO llega a 0 (iPEEP ${m.autoPeep.toFixed(1)})` };
        lungCallout = { zoneIdx: 0, tone: 'err', text: `② Aire atrapado: no alcanza a vaciarse` };
        steps = [
          { num: '①', targetId: 'panel-wave', badge: 'MIRA FLUJO', tone: 'err', where: 'Curva de Flujo', text: `El flujo espiratorio se corta antes de volver a 0 (zona ámbar = Auto-PEEP ${m.autoPeep.toFixed(1)}).` },
          { num: '②', targetId: 'panel-lung', badge: 'HIPERINFLADO', tone: 'err', where: 'Pulmón Vivo', text: `Te (${m.te.toFixed(1)}s) es menor a 3τ (${(m.tau * 3).toFixed(1)}s): queda aire atrapado.` },
          { num: '③', targetId: 'card-co2', badge: '¡SUBE CO₂!', tone: 'err', where: 'Paradoja CO₂', text: `Aunque subiste FR, cae VTe (${Math.round(m.vte)} mL) y SUBE PaCO₂ a ${Math.round(m.paco2)}. ¡Baja la FR!` }
        ];
      } else {
        title = `${up ? '↑ Subiste' : '↓ Bajaste'} FR (${prevVal} → ${newVal}/min)`;
        tone = up ? 'primary' : 'ok';
        waveCallout = { anchor: 'flow_zero', tone: 'primary', text: `① ${up ? 'Ciclos más juntos' : 'Más tiempo para botar aire'} (Te ${m.te.toFixed(1)}s)` };
        lungCallout = { zoneIdx: 1, tone: 'ok', text: `② Vaciado completo · iPEEP ${m.autoPeep.toFixed(1)}` };
        steps = [
          { num: '①', targetId: 'panel-wave', badge: 'MIRA FLUJO', tone: 'primary', where: 'Curva Flujo', text: `Tiempo espiratorio ahora es ${m.te.toFixed(1)}s (I:E ${m.te >= m.ti ? '1:' + (m.te / m.ti).toFixed(1) : (m.ti / m.te).toFixed(1) + ':1'}) y el flujo llega a 0.` },
          { num: '②', targetId: 'card-co2', badge: up ? 'LAVA CO₂' : 'CAMBIA CO₂', tone: up ? 'ok' : 'warn', where: 'Monitor PaCO₂', text: `${up ? 'Más ventilación minuto → baja' : 'Menos ventilación minuto → cambia'} PaCO₂ (${Math.round(m.paco2)} mmHg).` },
          { num: '③', targetId: 'panel-trend', badge: 'TENDENCIA', tone: 'primary', where: 'Tendencia', text: `Sigue la curva ámbar de PaCO₂ en vivo.` }
        ];
      }
    } else if (key === 'vt' || key === 'pi') {
      const up = newVal > prevVal;
      const lbl = key === 'vt' ? `Volumen VT (${prevVal} → ${newVal} mL)` : `Presión PI (${prevVal} → ${newVal})`;
      title = `${up ? '↑ Subiste' : '↓ Bajaste'} ${lbl}`;
      tone = m.dp > 15 ? 'err' : 'primary';
      waveCallout = { anchor: 'peak', tone: m.dp > 15 ? 'err' : 'primary', text: `① ${up ? '↑ Sube' : '↓ Baja'} Ppico (${Math.round(m.ppeak)}) y ΔP (${m.dp.toFixed(1)})` };
      lungCallout = { zoneIdx: 1, tone: m.dp > 15 ? 'warn' : 'primary', text: `② Alvéolos se expanden ${up ? 'más' : 'menos'} (${Math.round(m.vte)} mL)` };
      steps = [
        { num: '①', targetId: 'panel-wave', badge: 'MIRA PICO', tone: m.dp > 15 ? 'err' : 'primary', where: 'Curva Presión', text: `${up ? 'Sube' : 'Baja'} Ppico (${Math.round(m.ppeak)}), Pplat (${Math.round(m.pplat)}) y ΔP (${m.dp.toFixed(1)} ${m.dp > 15 ? '⚠ >15' : '✓'}).` },
        { num: '②', targetId: 'panel-lung', badge: 'EXPANSIÓN', tone: 'primary', where: 'Pulmón Vivo', text: `Cada ciclo mueve ${Math.round(m.vte)} mL dentro de los alvéolos.` },
        { num: '③', targetId: 'card-co2', badge: up ? 'BAJA CO₂' : 'SUBE CO₂', tone: 'primary', where: 'Monitor PaCO₂', text: `Al mover ${up ? 'más' : 'menos'} volumen, PaCO₂ va a ${Math.round(m.paco2)} mmHg.` }
      ];
    } else if (key === 'fio2') {
      const up = newVal > prevVal;
      title = `${up ? '↑ Subiste' : '↓ Bajaste'} FiO₂ (${prevVal}% → ${newVal}%)`;
      tone = m.effShunt > 30 ? 'warn' : 'ok';
      waveCallout = null;
      lungCallout = m.effShunt > 30 ? { zoneIdx: 2, tone: 'warn', text: `② Ojo: si el alvéolo está cerrado (Shunt ${shuntR}%), FiO₂ no entra ahí` } : { zoneIdx: 1, tone: 'ok', text: `② Más O₂ en alvéolos abiertos → sube PaO₂` };
      steps = [
        { num: '①', targetId: 'card-spo2', badge: 'MIRA SpO₂', tone: 'primary', where: 'Monitor SpO₂', text: `Cambia la oferta de O₂: SpO₂ ${m.spo2}% (P/F ${Math.round(m.pf)}).` },
        { num: '②', targetId: 'panel-lung', badge: m.effShunt > 30 ? 'SHUNT ALTO' : 'HEMATOSIS', tone: m.effShunt > 30 ? 'warn' : 'ok', where: 'Pulmón Vivo', text: m.effShunt > 30 ? `FiO₂ sola no abre alvéolos colapsados (Shunt ${shuntR}%): necesitas PEEP.` : `Alvéolos abiertos aprovechan bien la nueva FiO₂.` }
      ];
    } else if (key === 'mode') {
      const descMap = {
        VC: 'Flujo constante (cuadrado) y presión variable según resistencia y complianza.',
        PC: 'Presión cuadrada constante y flujo desacelerado; el volumen varía si cambia el pulmón.',
        PRVC: 'Regula automáticamente la presión (flujo desacelerado) para asegurar tu VT objetivo.',
        PSV: 'Cada ciclo lo dispara el paciente (Pmus) con soporte de presión.'
      };
      title = `Cambiaste a modo ${newVal}`;
      tone = 'primary';
      waveCallout = { anchor: 'peak', tone: 'primary', text: `① Mira cómo cambia la forma de Presión y Flujo` };
      steps = [
        { num: '①', targetId: 'panel-wave', badge: 'FORMA ONDA', tone: 'primary', where: 'Curvas', text: descMap[newVal] || 'Observa la nueva morfología de curvas.' },
        { num: '②', targetId: 'card-spo2', badge: 'MONITOR', tone: 'primary', where: 'Vigilancia', text: `Controla VTe (${Math.round(m.vte)} mL), Ppico (${Math.round(m.ppeak)}) y ΔP (${m.dp.toFixed(1)}).` }
      ];
    } else if (key === 'hold_insp') {
      title = '⏸ Pausa Inspiratoria (Flujo = 0)';
      tone = 'warn';
      waveCallout = { anchor: 'peak', tone: 'warn', text: `① Flujo=0 → aquí lees Pplat (${m.pplat.toFixed(1)}) y ΔP` };
      steps = [
        { num: '①', targetId: 'panel-wave', badge: 'LEE Pplat', tone: 'warn', where: 'Curva Presión', text: `Al cortar el flujo desaparece la resistencia: la meseta muestra la presión alveolar real (Pplat ${m.pplat.toFixed(1)}, ΔP ${(m.pplat - m.peeptot).toFixed(1)}).` }
      ];
    } else if (key === 'hold_exp') {
      title = '⏸ Pausa Espiratoria (Mide Auto-PEEP)';
      tone = 'warn';
      waveCallout = { anchor: 'peep', tone: 'warn', text: `① Presión sube a PEEPtot (${m.peeptot.toFixed(1)}) = iPEEP ${m.autoPeep.toFixed(1)}` };
      steps = [
        { num: '①', targetId: 'panel-wave', badge: 'LEE iPEEP', tone: 'warn', where: 'Curva Presión', text: `Con válvulas cerradas al final de espiración se equilibra la presión atrapada: Auto-PEEP = ${m.autoPeep.toFixed(1)} cmH₂O.` }
      ];
    } else {
      return;
    }

    state.guideSoloTarget = null;
    state.guide = { title, tone, expiresAt: performance.now() + 12000, waveCallout, lungCallout, steps };
    renderGuideCard();
  }

  function syncVentControls() {
    const v = state.confirmMode ? state.pendingVent : state.vent;
    const set = (id, vid, val, fmt = x => x) => { document.getElementById(id).value = val; document.getElementById(vid).textContent = fmt(val); };
    set('c-peep', 'vc-peep', v.peep); set('c-fio2', 'vc-fio2', v.fio2); set('c-rr', 'vc-rr', v.rr);
    set('c-vt', 'vc-vt', v.vt); set('c-pi', 'vc-pi', v.pi); set('c-flow', 'vc-flow', v.flow);
    set('c-ti', 'vc-ti', v.ti, x => Number(x).toFixed(1)); set('c-pmax', 'vc-pmax', v.pmax); set('c-pmus', 'vc-pmus', state.pat.pmus);
    const isVC = v.mode === 'VC', isPC = v.mode === 'PC', isPRVC = v.mode === 'PRVC', isPSV = v.mode === 'PSV';
    document.getElementById('tile-vt').classList.toggle('hidden', !(isVC || isPRVC));
    document.getElementById('tile-pi').classList.toggle('hidden', !(isPC || isPSV));
    document.getElementById('tile-flow').classList.toggle('hidden', !isVC);
    document.getElementById('tile-ti').classList.toggle('hidden', !(isPC || isPRVC));
    document.querySelectorAll('.mode-btn').forEach(b => b.dataset.active = (b.dataset.mode === v.mode) ? 'true' : 'false');
    document.querySelectorAll('[data-qpeep]').forEach(b => b.dataset.active = (Number(b.dataset.qpeep) === v.peep) ? 'true' : 'false');
    document.querySelectorAll('[data-qrr]').forEach(b => b.dataset.active = (Number(b.dataset.qrr) === v.rr) ? 'true' : 'false');
  }

  function syncInstructorControls() {
    const p = state.pat;
    document.getElementById('p-cst').value = p.cst; document.getElementById('v-cst').textContent = p.cst;
    document.getElementById('p-raw').value = p.raw; document.getElementById('v-raw').textContent = p.raw;
    document.getElementById('p-thresh').value = p.overdistPeep; document.getElementById('v-thresh').textContent = p.overdistPeep;
    const metabEl = document.getElementById('p-metab'); if (metabEl) metabEl.value = String(p.metabBe ?? 0);
    const altEl = document.getElementById('p-alt'); if (altEl) altEl.value = String(p.altitudeM ?? 0);
    const labels = { 0: 'Sano (0%)', 25: 'Leve (25%)', 50: 'Moderado (50%)', 75: 'Alto (75%)' };
    document.getElementById('inst-shunt-lbl').textContent = labels[p.shuntLvl] || `${p.shuntLvl}%`;
    document.querySelectorAll('.shunt-lvl').forEach(b => b.dataset.active = (Number(b.dataset.shunt) === p.shuntLvl) ? 'true' : 'false');
    document.querySelectorAll('[data-case]').forEach(b => b.dataset.active = (b.dataset.case === state.activeCase) ? 'true' : 'false');
  }

  function renderLiveFeed(key, prevVal, newVal, prevM, newM) {
    const pill = document.getElementById('feed-action-pill');
    const list = document.getElementById('feed-list');
    const box = document.getElementById('live-change-feed');
    if (!pill || !list || !box) return;

    const names = { peep: 'PEEP', rr: 'FR', vt: 'VT', pi: 'Presión PI', fio2: 'FiO₂', flow: 'Flujo', ti: 'Ti', pmax: 'Pmax' };
    const fmt = (k, x) => k === 'fio2' ? `${x}%` : (k === 'vt' ? `${x} mL` : (k === 'ti' ? `${Number(x).toFixed(1)}s` : `${x}`));
    const up = newVal > prevVal;
    pill.textContent = `${up ? '↑' : '↓'} ${names[key] || key}: ${fmt(key, prevVal)} → ${fmt(key, newVal)}`;
    pill.style.color = 'var(--primary)';

    const rows = [];
    const addRow = (num, icon, col, head, why) => {
      rows.push(`<div class="flex items-start gap-1.5"><span class="font-mono font-bold shrink-0" style="color:${col}">${num}</span><span><strong style="color:${col}">${icon} ${head}</strong> — ${why}</span></div>`);
    };

    const dSpo2 = Math.round(newM.spo2) - Math.round(prevM.spo2);
    const dCo2 = Math.round(newM.paco2) - Math.round(prevM.paco2);
    const dEt = Math.round(newM.etco2 || 0) - Math.round(prevM.etco2 || 0);
    const dMap = Math.round(newM.map) - Math.round(prevM.map);
    const dShunt = Math.round(newM.effShunt) - Math.round(prevM.effShunt);
    const dVd = Math.round(newM.vdEff * 100) - Math.round(prevM.vdEff * 100);

    let step = 1;
    if (key === 'peep') {
      if (newM.overdistCm > 0.5) {
        addRow(`${step++}.`, '⛔', 'var(--error)', `Sobredistensión (PEEP ${newVal} > ${state.pat.overdistPeep})`, `aplasta vasos superiores → sube Espacio Muerto (${Math.round(newM.vdEff * 100)}%).`);
      } else if (up) {
        addRow(`${step++}.`, '↑', 'var(--success)', `Reclutamiento basal (Ppico ${Math.round(newM.ppeak)})`, `abre alvéolos cerrados y baja Shunt (${Math.round(newM.effShunt)}%).`);
      } else {
        addRow(`${step++}.`, '↓', 'var(--warning)', `Baja presión basal (Ppico ${Math.round(newM.ppeak)})`, `menos soporte en bases (Shunt ${Math.round(newM.effShunt)}%).`);
      }
    } else if (key === 'rr') {
      if (newM.autoPeep > 3.0) {
        addRow(`${step++}.`, '⛔', 'var(--error)', `Atrapamiento (iPEEP ${newM.autoPeep.toFixed(1)})`, `Te (${newM.te.toFixed(1)}s) < 3τ (${(newM.tau * 3).toFixed(1)}s) → cae VTe (${Math.round(newM.vte)} mL) y retiene CO₂.`);
      } else {
        addRow(`${step++}.`, up ? '↑' : '↓', 'var(--primary)', `Tiempo espiratorio Te ${newM.te.toFixed(1)}s`, up ? `más ciclos/min para lavar CO₂ (flujo llega a 0 ✓).` : `más tiempo para vaciar aire (iPEEP ${newM.autoPeep.toFixed(1)}).`);
      }
    } else if (key === 'vt' || key === 'pi') {
      addRow(`${step++}.`, up ? '↑' : '↓', newM.dp > 15 ? 'var(--error)' : 'var(--primary)', `VTe ${Math.round(newM.vte)} mL · ΔP ${newM.dp.toFixed(1)}`, newM.dp > 15 ? `⚠ Driving Pressure > 15 (riesgo volutrauma).` : `en rango protector (Pplat ${Math.round(newM.pplat)}).`);
    } else if (key === 'fio2') {
      addRow(`${step++}.`, up ? '↑' : '↓', up ? 'var(--primary)' : 'var(--warning)', `Oxígeno inspirado ${newVal}%`, Math.round(newM.effShunt) > 30 ? `ojo: Shunt alto (${Math.round(newM.effShunt)}%) requiere PEEP para abrir bases.` : `mejora oferta de O₂ en alvéolos abiertos.`);
    }

    if (Math.abs(dSpo2) >= 1) {
      addRow(`${step++}.`, dSpo2 > 0 ? '↑' : '↓', dSpo2 > 0 ? 'var(--success)' : 'var(--error)', `Saturación SpO₂: ${prevM.spo2}% → ${newM.spo2}%`, dShunt < -1 ? `bajó el Shunt (${Math.round(newM.effShunt)}%).` : (dShunt > 1 ? `subió el Shunt (${Math.round(newM.effShunt)}%).` : `cambio directo en PaO₂.`));
    }
    if (Math.abs(dCo2) >= 1) {
      const capnoNote = (dCo2 > 0 && dEt < 0) ? `EtCO₂ cae a ${Math.round(newM.etco2)} (brecha Δ ${Math.round(newM.co2Grad)} mmHg).` : `pH ahora ${newM.ph.toFixed(2)}.`;
      addRow(`${step++}.`, dCo2 > 0 ? '↑' : '↓', dCo2 < 0 ? 'var(--success)' : 'var(--warning)', `PaCO₂: ${Math.round(prevM.paco2)} → ${Math.round(newM.paco2)} mmHg`, capnoNote);
    } else if (dVd >= 3) {
      addRow(`${step++}.`, '↑', 'var(--warning)', `Espacio muerto: ${Math.round(newM.vdEff * 100)}%`, `más alvéolos ventilados sin sangre.`);
    }
    if (Math.abs(dMap) >= 2 && step <= 4) {
      addRow(`${step++}.`, dMap > 0 ? '↑' : '↓', dMap > 0 ? 'var(--success)' : 'var(--warning)', `Presión arterial MAP: ${Math.round(prevM.map)} → ${Math.round(newM.map)}`, dMap < 0 ? `mayor presión intratorácica frena retorno venoso.` : `mejora el retorno venoso.`);
    }
    if (rows.length < 2) {
      addRow(`${step++}.`, '•', 'var(--muted-foreground)', `Estado actual`, `SpO₂ ${newM.spo2}% · PaCO₂ ${Math.round(newM.paco2)} · EtCO₂ ${Math.round(newM.etco2 || 0)} · MAP ${Math.round(newM.map)}.`);
    }

    const danger = newM.overdistCm > 0.5 || newM.autoPeep > 3.0 || newM.dp > 15;
    box.style.borderColor = danger ? 'var(--error)' : 'var(--primary)';
    list.innerHTML = rows.join('');
  }

  function applyVentChange(key, val, tileId) {
    if (state.confirmMode) {
      state.pendingVent[key] = val;
      if (tileId) document.getElementById(tileId).classList.add('pending');
      document.getElementById('btn-accept').classList.remove('hidden');
      syncVentControls();
      return;
    }
    const prevVal = state.vent[key];
    const prevM = { ...sim.m };
    state.vent[key] = val; state.pendingVent[key] = val;
    syncVentControls();
    updatePhysiology(0.96);
    pushTrendPoint();
    if (prevVal !== val) {
      triggerGuide(key, prevVal, val);
      renderLiveFeed(key, prevVal, val, prevM, sim.m);
    }
    updateUI();
    drawLivingLung(0);
    drawWaveforms();
    drawRightChart();
  }

  function loadCase(key) {
    const cs = CASES[key]; if (!cs) return;
    state.activeCase = key; state.vent = { ...cs.vent }; state.pendingVent = { ...cs.vent };
    state.pat = { metabBe: 0, altitudeM: 0, ...cs.pat };
    state.guide = null; state.guideSoloTarget = null; clearSpotlights();
    document.getElementById('btn-accept').classList.add('hidden');
    document.querySelectorAll('.knob-card').forEach(k => k.classList.remove('pending'));
    syncVentControls(); syncInstructorControls(); prewarm(10); updateUI();
    const pill = document.getElementById('feed-action-pill');
    const list = document.getElementById('feed-list');
    if (pill && list) {
      pill.textContent = 'Caso cargado';
      list.innerHTML = `<div class="text-[var(--muted-foreground)]">Mueve <strong>PEEP</strong>, <strong>FR</strong> o <strong>VT</strong> arriba para ver aquí en tiempo real y ordenado cada cambio de SpO₂, PaCO₂, EtCO₂ y MAP.</div>`;
    }
    drawLivingLung(0); drawWaveforms(); drawRightChart();
  }

  // Interactive hover/click inspection directly on the living lung canvas -> floating popover right at mouse cursor!
  const lungCanvas = document.getElementById('canvas-lung');
  function inspectLungAt(clientX, clientY) {
    const r = lungCanvas.getBoundingClientRect();
    const x = clientX - r.left, y = clientY - r.top;
    const hit = sim.hitZones.find(z => x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h);
    if (hit) {
      state.hoverZone = hit.zoneIdx ?? null;
      const meta = hit.zoneIdx === 0 ? ['ZONA 1', 'Pulmón Superior (Zona de West 1)']
        : hit.zoneIdx === 1 ? ['ZONA 2', 'Pulmón Medio (Hematosis)']
        : hit.zoneIdx === 2 ? ['ZONA 3', 'Bases del Pulmón (Reclutamiento)']
        : (hit.msg.startsWith('Pulmón Dinámico') ? ['HAMILTON', 'Pulmón Dinámico (Dynamic Lung™)'] : ['TRÁQUEA', 'Vía Aérea y Bronquios']);
      showCustomTip(meta[0], meta[1], hit.msg, clientX, clientY);
    } else {
      state.hoverZone = null;
      hideTip();
    }
  }
  lungCanvas.addEventListener('mousemove', e => inspectLungAt(e.clientX, e.clientY));
  lungCanvas.addEventListener('click', e => inspectLungAt(e.clientX, e.clientY));
  lungCanvas.addEventListener('mouseleave', () => { state.hoverZone = null; hideTip(); });

  // Guide ON/OFF toggle & Replay button
  document.getElementById('btn-guide').addEventListener('click', e => {
    state.guideEnabled = !state.guideEnabled;
    e.target.dataset.active = state.guideEnabled ? 'true' : 'false';
    e.target.textContent = state.guideEnabled ? '💡 Guía: ON' : '💡 Guía: OFF';
    if (!state.guideEnabled) { state.guideSoloTarget = null; clearSpotlights(); }
    else if (state.guide) { state.guide.expiresAt = performance.now() + 12000; }
    renderGuideCard(); updateUI(); drawLivingLung(0); drawWaveforms();
  });
  document.getElementById('btn-replay-guide').addEventListener('click', () => {
    if (!state.guide) return;
    state.guideSoloTarget = null;
    state.guide.expiresAt = performance.now() + 12000;
    applySpotlights(); drawLivingLung(0); drawWaveforms();
  });

  // Skin switch PB-980 <-> Hamilton
  document.getElementById('skin-pb').addEventListener('click', () => applySkin('pb'));
  document.getElementById('skin-ham').addEventListener('click', () => applySkin('hamilton'));

  // Quick titration pills (PEEP 5|10|14|18|22 & FR 12|16|26|34)
  document.querySelectorAll('[data-qpeep]').forEach(b => b.addEventListener('click', () => applyVentChange('peep', Number(b.dataset.qpeep), 'tile-peep')));
  document.querySelectorAll('[data-qrr]').forEach(b => b.addEventListener('click', () => applyVentChange('rr', Number(b.dataset.qrr), 'tile-rr')));

  // Tactile - / + step buttons
  const LIMITS = { peep: [0, 26], rr: [6, 42], vt: [220, 750], pi: [4, 32], fio2: [21, 100] };
  document.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => {
    const key = b.dataset.step, delta = Number(b.dataset.delta);
    const [mn, mx] = LIMITS[key];
    const cur = state.confirmMode ? state.pendingVent[key] : state.vent[key];
    const next = Math.max(mn, Math.min(mx, cur + delta));
    applyVentChange(key, next, `tile-${key}`);
  }));

  // Advanced controls toggle
  document.getElementById('btn-adv-toggle').addEventListener('click', () => {
    const p = document.getElementById('pane-adv');
    const isHidden = p.classList.toggle('hidden');
    document.getElementById('adv-chevron').textContent = isHidden ? '▸' : '▾';
  });

  // Capnography quick toggle + "Todas las curvas ▾" dropdown + Time scale (10s / 15s / 30s)
  const syncCurvesUI = () => {
    const capBtn = document.getElementById('btn-capno-quick');
    if (capBtn) capBtn.dataset.active = state.curves.capno ? 'true' : 'false';
    const map = { paw: 'chk-c-paw', flow: 'chk-c-flow', capno: 'chk-c-capno', vol: 'chk-c-vol', palv: 'chk-c-palv', pmus: 'chk-c-pmus' };
    Object.entries(map).forEach(([k, id]) => {
      const el = document.getElementById(id);
      if (el) el.checked = !!state.curves[k];
    });
  };
  document.getElementById('btn-capno-quick').addEventListener('click', () => {
    state.curves.capno = !state.curves.capno;
    syncCurvesUI();
    drawWaveforms();
  });
  const curvesMenuBtn = document.getElementById('btn-curves-menu');
  const curvesDrop = document.getElementById('curves-dropdown');
  curvesMenuBtn.addEventListener('click', e => {
    e.stopPropagation();
    const isHidden = curvesDrop.classList.toggle('hidden');
    curvesMenuBtn.dataset.active = isHidden ? 'false' : 'true';
  });
  curvesDrop.addEventListener('click', e => e.stopPropagation());
  document.addEventListener('click', () => {
    if (!curvesDrop.classList.contains('hidden')) {
      curvesDrop.classList.add('hidden');
      curvesMenuBtn.dataset.active = 'false';
    }
  });
  document.getElementById('btn-curves-all').addEventListener('click', () => {
    ['paw', 'flow', 'capno', 'vol', 'palv', 'pmus'].forEach(k => { state.curves[k] = true; });
    syncCurvesUI();
    drawWaveforms();
  });
  [['chk-c-paw', 'paw'], ['chk-c-flow', 'flow'], ['chk-c-capno', 'capno'], ['chk-c-vol', 'vol'], ['chk-c-palv', 'palv'], ['chk-c-pmus', 'pmus']].forEach(([id, key]) => {
    document.getElementById(id).addEventListener('change', e => {
      state.curves[key] = e.target.checked;
      // Ensure at least one main track stays visible
      if (!state.curves.paw && !state.curves.flow && !state.curves.capno && !state.curves.vol && !state.curves.pmus) {
        state.curves.paw = true;
      }
      syncCurvesUI();
      drawWaveforms();
    });
  });
  document.getElementById('sel-window').addEventListener('change', e => {
    state.windowSec = Number(e.target.value) || 10;
    drawWaveforms();
  });
  syncCurvesUI();

  // Right chart tab switch
  document.getElementById('rtab-trend').addEventListener('click', () => {
    state.rightTab = 'trend';
    document.getElementById('rtab-trend').dataset.active = 'true';
    document.getElementById('rtab-curve').dataset.active = 'false';
    document.getElementById('btn-clear-trend').classList.remove('hidden');
    updateRightLegend(); drawRightChart();
  });
  document.getElementById('rtab-curve').addEventListener('click', () => {
    state.rightTab = 'curve';
    document.getElementById('rtab-trend').dataset.active = 'false';
    document.getElementById('rtab-curve').dataset.active = 'true';
    document.getElementById('btn-clear-trend').classList.add('hidden');
    updateRightLegend(); drawRightChart();
  });
  document.getElementById('btn-clear-trend').addEventListener('click', () => {
    sim.trend = [{ t: sim.t, spo2: sim.m.spo2, paco2: sim.m.paco2, peep: state.vent.peep }];
    drawRightChart();
  });

  // Left tab switcher
  document.getElementById('tab-vent').addEventListener('click', () => {
    document.getElementById('pane-vent').classList.remove('hidden'); document.getElementById('pane-inst').classList.add('hidden');
    document.getElementById('tab-vent').dataset.active = 'true'; document.getElementById('tab-inst').dataset.active = 'false';
  });
  document.getElementById('tab-inst').addEventListener('click', () => {
    document.getElementById('pane-vent').classList.add('hidden'); document.getElementById('pane-inst').classList.remove('hidden');
    document.getElementById('tab-vent').dataset.active = 'false'; document.getElementById('tab-inst').dataset.active = 'true';
  });

  document.querySelectorAll('[data-case]').forEach(b => b.addEventListener('click', () => loadCase(b.dataset.case)));
  document.getElementById('btn-pause').addEventListener('click', e => { state.running = !state.running; e.target.textContent = state.running ? '⏸' : '▶'; });
  document.getElementById('btn-insp-hold').addEventListener('click', () => { state.holdType = 'INSP'; state.holdTimer = 1.8; triggerGuide('hold_insp', 0, 1); drawWaveforms(); });
  document.getElementById('btn-exp-hold').addEventListener('click', () => { state.holdType = 'EXP'; state.holdTimer = 1.8; triggerGuide('hold_exp', 0, 1); drawWaveforms(); });

  document.getElementById('chk-pb-confirm').addEventListener('change', e => {
    state.confirmMode = e.target.checked; state.pendingVent = { ...state.vent };
    document.getElementById('btn-accept').classList.add('hidden');
    document.querySelectorAll('.knob-card').forEach(k => k.classList.remove('pending'));
  });
  document.getElementById('btn-accept').addEventListener('click', () => {
    const prev = { ...state.vent };
    state.vent = { ...state.pendingVent }; document.getElementById('btn-accept').classList.add('hidden');
    document.querySelectorAll('.knob-card').forEach(k => k.classList.remove('pending'));
    updatePhysiology(0.96); pushTrendPoint();
    const changedKey = ['peep', 'rr', 'vt', 'pi', 'fio2', 'mode'].find(k => prev[k] !== state.vent[k]);
    if (changedKey) triggerGuide(changedKey, prev[changedKey], state.vent[changedKey]);
    updateUI(); drawLivingLung(0); drawWaveforms(); drawRightChart();
  });

  document.querySelectorAll('.mode-btn').forEach(b => b.addEventListener('click', () => {
    const m = b.dataset.mode, prevMode = state.vent.mode;
    if (state.confirmMode) { state.pendingVent.mode = m; document.getElementById('btn-accept').classList.remove('hidden'); }
    else { state.vent.mode = m; state.pendingVent.mode = m; if (m === 'PSV' && state.pat.pmus < 5) state.pat.pmus = 7; }
    syncVentControls(); updatePhysiology(0.75);
    if (!state.confirmMode && prevMode !== m) triggerGuide('mode', prevMode, m);
    updateUI(); drawWaveforms();
  }));

  const bindVent = (id, key, tileId) => document.getElementById(id).addEventListener('input', e => applyVentChange(key, Number(e.target.value), tileId));
  bindVent('c-peep', 'peep', 'tile-peep'); bindVent('c-fio2', 'fio2', 'tile-fio2');
  bindVent('c-rr', 'rr', 'tile-rr'); bindVent('c-vt', 'vt', 'tile-vt');
  bindVent('c-pi', 'pi', 'tile-pi'); bindVent('c-flow', 'flow', 'tile-flow');
  bindVent('c-ti', 'ti', 'tile-ti'); bindVent('c-pmax', 'pmax', 'tile-pmax');
  document.getElementById('c-pmus').addEventListener('input', e => { state.pat.pmus = Number(e.target.value); document.getElementById('vc-pmus').textContent = state.pat.pmus; });

  document.querySelectorAll('.shunt-lvl').forEach(b => b.addEventListener('click', () => {
    state.pat.shuntLvl = Number(b.dataset.shunt); state.pat.recrPot = state.pat.shuntLvl >= 50 ? 1.0 : (state.pat.shuntLvl === 25 ? 0.55 : 0.20);
    state.activeCase = 'custom'; syncInstructorControls(); updatePhysiology(0.9); pushTrendPoint(); updateUI(); drawLivingLung(0); drawRightChart();
  }));
  const bindPat = (id, key, vid) => document.getElementById(id).addEventListener('input', e => {
    state.pat[key] = Number(e.target.value); document.getElementById(vid).textContent = state.pat[key];
    state.activeCase = 'custom'; syncInstructorControls(); updatePhysiology(0.96); pushTrendPoint(); updateUI(); drawLivingLung(0); drawRightChart();
  });
  bindPat('p-cst', 'cst', 'v-cst'); bindPat('p-raw', 'raw', 'v-raw'); bindPat('p-thresh', 'overdistPeep', 'v-thresh');
  document.getElementById('p-metab').addEventListener('change', e => {
    state.pat.metabBe = Number(e.target.value) || 0;
    state.activeCase = 'custom'; syncInstructorControls(); updatePhysiology(0.96); updateUI(); drawRightChart();
  });
  document.getElementById('p-alt').addEventListener('change', e => {
    state.pat.altitudeM = Number(e.target.value) || 0;
    state.activeCase = 'custom'; syncInstructorControls(); updatePhysiology(0.96); pushTrendPoint(); updateUI(); drawLivingLung(0); drawRightChart();
  });

  /* =====================================================================
     FLOATING MOUSE-HOVER CLINICAL TOOLTIP POPOVER (STARTS WITH SIGLA!)
     ===================================================================== */
  const TIP_DICT = {
    skin_pb: ['PB-980', 'Puritan Bennett 980 (Interfaz Beca)', 'Usa nomenclatura y controles del Puritan Bennett 980 (A/C VC, A/C PC, VC+, PSV, FiO₂ y botón Aceptar) que manejan en la beca.'],
    skin_ham: ['HAMILTON', 'Hamilton-C6 (Pulmón Dinámico™)', 'Cambia la estética y nombres a Hamilton ((S)CMV, P-CMV, APVcmv, SPONT) y activa el Pulmón Dinámico con corazón latiendo según la MAP.'],
    case_pneu: ['SHUNT 75%', 'Caso 1 · Neumonía Multifocal (SpO₂ 80%)', 'Paciente recién intubado con alto Shunt y umbral de sobredistensión en PEEP 18: responde a PEEP hasta 18 y luego empeora por Zona 1.'],
    case_copd: ['EPOC', 'Caso 2 · Obstructivo (FR Alta → Retiene CO₂)', 'Resistencia alta (Raw 22) y 3τ largo: al subir demasiado la FR se acorta Te, aparece Auto-PEEP (iPEEP) y paradójicamente SUBE la PaCO₂.'],
    case_fibr: ['FIBROSIS', 'Caso 3 · Pulmón Rígido No Reclutable', 'Baja complianza y poco reclutamiento: subir PEEP apenas mejora la SpO₂ y rápidamente sobredistiende (umbral PEEP 12).'],
    case_norm: ['SANO', 'Caso 4 · Pulmón Normal (Control)', 'Complianza y resistencia normales (Shunt 0%) para comparar cómo responde un pulmón sano frente a uno enfermo.'],
    alarm: ['ESTADO', 'Monitor de Alarmas Clínicas', 'Resume en tiempo real las alertas críticas: hipoxemia (SpO₂ <88%), sobredistensión, hipercapnia, Auto-PEEP o hipotensión (MAP <65).'],
    guide: ['GUÍA', 'Guía Viva con Flechas ① ② ③ ④', 'Modo docente: al mover cualquier parámetro ilumina con badges numerados y flechas en pantalla qué cambia en paralelo y dónde mirarlo.'],
    hold_insp: ['Pplat', 'Pausa Inspiratoria (Flujo = 0)', 'Cierra ambas válvulas al final de inspiración para igualar presiones y leer la presión alveolar real (Pplat) y la Driving Pressure (ΔP).'],
    hold_exp: ['iPEEP', 'Pausa Espiratoria (Medir Auto-PEEP)', 'Cierra las válvulas al final de espiración para equilibrar el aire atrapado y leer la PEEP total (PEEP programada + Auto-PEEP).'],
    pause: ['PAUSA', 'Congelar / Reanudar Simulación', 'Detiene el barrido de todas las curvas y la animación del pulmón para discutir un ciclo específico en clase.'],
    theme: ['TEMA', 'Modo Oscuro / Claro', 'Alterna entre modo UCI oscuro y fondo claro para proyectores o lectura con luz natural.'],
    tab_vent: ['VENT.', 'Pestaña Controles del Ventilador', 'Modifica modo ventilatorio, PEEP, FR, VT/PI, FiO₂ y ajustes finos en tiempo real.'],
    tab_inst: ['PACIENTE', 'Pestaña Configuración del Pulmón', 'Permite al docente fijar Shunt inicial (0/25/50/75%), Cst, Raw, umbral de sobredistensión, trastorno metabólico y altitud.'],
    mode_vc: ['A/C VC', 'Volumen Control · (S)CMV', 'Entrega un volumen tidal fijo (VT) con flujo cuadrado constante. La presión pico varía según complianza y resistencia.'],
    mode_pc: ['A/C PC', 'Presión Control · P-CMV', 'Mantiene presión inspiratoria cuadrada fija con flujo desacelerado. El volumen entregado (VTe) cae si empeora la mecánica pulmonar.'],
    mode_prvc: ['VC+', 'Controlado por Presión / Volumen Objetivo · APVcmv', 'Asegura tu VT objetivo usando la mínima presión posible con flujo desacelerado automático.'],
    mode_psv: ['PSV', 'Presión Soporte · SPONT', 'Modo espontáneo: el paciente dispara cada ciclo con su diafragma (Pmus) y el ventilador lo apoya con una presión fija.'],
    peep: ['PEEP', 'Presión Positiva al Final de Espiración (cmH₂O)', 'Abre y sostiene los alvéolos basales (baja Shunt y sube SpO₂). Si supera el umbral aplasta capilares (Zona 1), sube VD/VT y PaCO₂ y cae SpO₂.'],
    rr: ['FR', 'Frecuencia Respiratoria (ciclos/min)', 'Aumenta ventilación minuto para lavar CO₂; si es excesiva acorta Te (<3τ), genera Auto-PEEP, cae VTe y paradójicamente RETIENE CO₂.'],
    vt: ['VT', 'Volumen Tidal Programado (mL)', 'Volumen por ciclo. En SDRA/neumonía se protege con ~6 mL/kg (380–440 mL) para mantener ΔP ≤ 15 cmH₂O y evitar volutrauma.'],
    pi: ['PI / PS', 'Presión Inspiratoria sobre PEEP (cmH₂O)', 'Presión que el ventilador suma por encima del PEEP en PC o PSV; define el volumen tidal resultante (VTe ≈ ΔP × Cst).'],
    fio2: ['FiO₂', 'Fracción Inspirada de Oxígeno (%)', 'Concentración de O₂ (21–100%). Sube PaO₂ en alvéolos ventilados, pero NO abre alvéolos cerrados (un Shunt alto requiere PEEP).'],
    adv_btn: ['FINOS', 'Ajustes Avanzados del Ventilador', 'Despliega Flujo inspiratorio, Tiempo inspiratorio (Ti), Límite de presión (Pmax) y Esfuerzo muscular (Pmus).'],
    flow: ['V̇', 'Flujo Inspiratorio (L/min)', 'Velocidad de entrada de aire en VC. Subir el flujo acorta Ti y regala más tiempo espiratorio (Te) — clave en EPOC contra Auto-PEEP.'],
    ti: ['Ti', 'Tiempo Inspiratorio (segundos)', 'Duración de la inspiración en PC / VC+. Alargar Ti sube la presión media pero acorta el tiempo para espirar (Te).'],
    pmax: ['Pmax', 'Límite Máximo de Presión (cmH₂O)', 'Tope de seguridad de vía aérea para evitar barotrauma cuando sube la resistencia o cae la complianza.'],
    pmus: ['Pmus', 'Esfuerzo Muscular del Diafragma (cmH₂O)', 'Presión negativa generada por el paciente. Dispara ciclos en PSV y se grafica como curva negativa al activar Pmus en "Curvas ▾".'],
    live_feed: ['EN VIVO', 'Monitor de Efecto de tu Cambio', 'Cada vez que mueves un control arriba, lista en orden (1, 2, 3, 4) qué sube, qué baja y por qué.'],
    pb_confirm: ['ACEPTAR', 'Confirmación Estilo PB-980', 'Cuando está activo, los cambios quedan pendientes en amarillo hasta pulsar "Aceptar cambios", igual que en el ventilador real.'],
    shunt: ['Qs/Qt', 'Shunt Intrapulmonar (Sangre sin O₂)', 'Fracción de sangre venosa que pasa por alvéolos cerrados sin oxigenarse. Al subir PEEP y abrir bases, el Shunt baja solo.'],
    cst: ['Cst', 'Complianza Estática (mL/cmH₂O)', 'Elasticidad pulmonar. Normal: 50–80 · SDRA rígido: 22–38 · EPOC/enfisema: >70 (atrapa aire).'],
    raw: ['Raw', 'Resistencia de Vía Aérea (cmH₂O/L/s)', 'Oposición al flujo por bronquios y tubo. Normal: 6–10 · EPOC/Asma: 16–28 → prolonga 3τ e inclina la capnografía en "aleta de tiburón".'],
    thresh: ['UMBRAL', 'Umbral de Sobredistensión (PEEP Crítico)', 'PEEP sobre el cual el pulmón deja de reclutar: aplasta capilares superiores (Zona 1), sube VD/VT y PaCO₂ y cae EtCO₂, SpO₂ y MAP.'],
    metab: ['BE', 'Trastorno Metabólico (Exceso de Base)', 'Simula acidosis o alcalosis metabólica basal (mEq/L), modificando directamente el pH arterial independientemente de la PaCO₂.'],
    alt: ['PB', 'Altitud y Presión Barométrica (m)', 'A mayor altitud cae la presión barométrica (760 mmHg a 0m → 495 mmHg en La Paz 3.640m), reduciendo PAO₂ y SpO₂ basal.'],
    lung_stage: ['PULMÓN', 'Animación Fisiológica en Tiempo Real', 'Pasa el mouse sobre la Tráquea o sobre cada Zona (1 Superior, 2 Media, 3 Bases) para ver exactamente qué está pasando ahí.'],
    ppeak: ['Ppico', 'Presión Pico de Vía Aérea (cmH₂O)', 'Presión máxima inspiratoria = presión resistiva (Flujo × Raw) + presión elástica alveolar (Pplat).'],
    pplat: ['Pplat', 'Presión Meseta / Alveolar (cmH₂O)', 'Presión real dentro del alvéolo con flujo cero (línea punteada Palv). Meta protectora en SDRA: < 30 cmH₂O.'],
    dp: ['ΔP', 'Driving Pressure (Pplat − PEEPtot)', 'Presión de distensión cíclica del pulmón funcional (VT / Cst). Principal predictor de VILI: objetivo < 15 cmH₂O.'],
    ipeep: ['iPEEP', 'Auto-PEEP / PEEP Intrínseca (cmH₂O)', 'Presión atrapada cuando el aire no alcanza a salir (Te < 3τ). Se delata en la curva de flujo que no vuelve a 0 antes del siguiente ciclo.'],
    vte: ['VTe', 'Volumen Tidal Espirado (mL)', 'Volumen real movilizado por ciclo. Si hay atrapamiento severo (FR alta en EPOC) o límite Pmax, el VTe cae y sube PaCO₂.'],
    ie: ['I:E', 'Relación Inspiración : Espiración', 'Proporción entre Ti y Te. En EPOC conviene 1:3 o 1:4 para vaciar aire; si se acerca a 1:1 aparece atrapamiento.'],
    capno: ['EtCO₂', 'Capnografía en Tiempo Real (mmHg)', 'Mide el CO₂ espirado ciclo a ciclo. Fase I (0), Fase II (ascenso), Fase III (meseta → EtCO₂; inclinada en "aleta de tiburón" en EPOC/Asma).'],
    curves: ['CURVAS', 'Menú "Todas las Curvas"', 'Enciende o apaga cualquier combinación de Presión (Paw), Flujo, Capnografía (EtCO₂), Volumen, Palv y Pmus.'],
    window_sec: ['TIEMPO', 'Escala Horizontal de Curvas (s)', 'Ajusta la ventana de tiempo visible en el monitor de curvas (10s, 15s o 30s).'],
    waves_box: ['ONDAS', 'Monitor Multiparamétrico en Vivo', 'Presión (azul), Flujo (verde, ámbar si atrapa), Capnografía (blanca), Volumen (violeta) y Pmus (magenta).'],
    spo2: ['SpO₂', 'Saturación Periférica de Oxígeno (%)', 'Porcentaje de hemoglobina saturada con O₂. Sube al reclutar bases con PEEP y cae si pasas el umbral de sobredistensión.'],
    pf: ['PaO₂/FiO₂', 'Índice de Kirby (Oxigenación)', 'Gravedad de hipoxemia: >300 normal · 200–300 leve · 100–200 moderada · <100 SDRA severo.'],
    paco2: ['PaCO₂', 'Presión Arterial de CO₂ (mmHg)', 'Normal: 35–45 mmHg. Sube si hay atrapamiento por FR alta o si aumenta el Espacio Muerto (VD/VT) por sobredistensión.'],
    ph: ['pH', 'Equilibrio Ácido-Base (Henderson-Hasselbalch)', 'Normal: 7.35–7.45. Baja con retención de CO₂ (acidosis respiratoria) o con acidosis metabólica (BE negativo).'],
    etco2: ['EtCO₂', 'CO₂ al Final de la Espiración (mmHg)', 'Pico final del capnograma (normal 3–5 mmHg bajo PaCO₂). Al sobredistender Zona 1, el EtCO₂ CAE mientras la PaCO₂ SUBE.'],
    co2grad: ['ΔCO₂', 'Gradiente PaCO₂ − EtCO₂ (mmHg)', 'Brecha entre CO₂ arterial y espirado (normal ≤5 mmHg). Si pasa de 12–15 mmHg confirma Espacio Muerto alveolar (Zona 1) o bajo gasto cardíaco.'],
    vdvt: ['VD/VT', 'Espacio Muerto Fisiológico (%)', 'Fracción del aire que ventila zonas SIN perfusión capilar. Normal ~30%. Sube rápido (>50%) al pasar el umbral de PEEP y retiene CO₂.'],
    map: ['MAP', 'Presión Arterial Media (mmHg)', 'Objetivo ≥65 mmHg. PEEP excesivo o Auto-PEEP aumentan la presión intratorácica, frenan el retorno venoso y bajan la MAP.'],
    co: ['CO', 'Gasto Cardíaco (L/min)', 'Volumen de sangre bombeado por minuto. Cae cuando la presión intratorácica excesiva comprime venas cavas y sobrecarga el ventrículo derecho.'],
    tau3: ['3τ', 'Tres Constantes de Tiempo (3 × Raw × Cst)', 'Tiempo necesario para vaciar ~95% del aire espirado. Si tu tiempo espiratorio (Te) es menor a 3τ, aparece atrapamiento (Auto-PEEP).'],
    trend_box: ['GRÁFICO', 'Tendencia Temporal / Mapa PEEP', 'Sigue en vivo cómo evolucionan SpO₂, PaCO₂ y PEEP durante tu titulación, o mira la curva completa de respuesta a PEEP.'],
    rtab_trend: ['TENDENCIA', 'Curva Histórica en Vivo', 'Grafica tus escalones de PEEP (azul) en paralelo con SpO₂ (verde) y PaCO₂ (ámbar).'],
    rtab_curve: ['MAPA PEEP', 'Curva Completa de Respuesta a PEEP', 'Muestra de 0 a 26 cmH₂O dónde recluta, dónde está el umbral óptimo y dónde quiebra por sobredistensión (Zona 1).'],
    clear_trend: ['LIMPIAR', 'Reiniciar Tendencia', 'Borra el historial del gráfico de tendencia para empezar una nueva demostración en clase.'],
    verdict: ['GUÍA', 'Resumen Clínico y Pasos ① ② ③ ④', 'Explica el diagnóstico actual y lista los pasos clickeables para iluminar cada efecto en pantalla.'],
    gas_panel: ['GASES', 'Gasometría Arterial Completa en Vivo', 'Muestra simultáneamente ácido-base (pH, PaCO₂, HCO₃⁻, BE) y oxigenación (PAO₂, PaO₂, D(A−a)O₂, SaO₂) con alerta de colores.'],
    gas_color_mode: ['ALERTA', 'Modo de Alerta de Colores', 'Con colores: Verde = normal, Naranja = alterado leve/moderado, Rojo = crítico. Sin colores: modo neutro para evaluar en clase.'],
    gas_hco3: ['HCO₃⁻', 'Bicarbonato Plasmático (mEq/L)', 'Normal: 22–26 mEq/L. Refleja el componente metabólico y compensación renal.'],
    gas_be: ['BE', 'Exceso de Base (mEq/L)', 'Normal: -2 a +2 mEq/L. Negativo = acidosis metabólica; positivo = alcalosis metabólica.'],
    gas_pao2_alv: ['PAO₂', 'Presión Alveolar de Oxígeno (mmHg)', 'Oxígeno disponible dentro del alvéolo según FiO₂, presión barométrica (altitud) y PaCO₂.'],
    gas_pao2: ['PaO₂', 'Presión Arterial de Oxígeno (mmHg)', 'Normal: 75–100 mmHg. Cae en hipoxemia por Shunt y sube al reclutar con PEEP o subir FiO₂.'],
    gas_aa: ['D(A−a)O₂', 'Gradiente Alvéolo-Arterial (mmHg)', 'Diferencia PAO₂ − PaO₂ (normal ≤ 20 mmHg). Elevado indica Shunt o alteración V/Q real.'],
    font_size: ['TEXTO', 'Tamaño de Letra (A / A+ / A++)', 'Aumenta o reduce el tamaño de todos los textos, botones y etiquetas del simulador para lectura cómoda o proyección en clase.']
  };

  const popover = document.getElementById('hover-popover');
  const hpSigla = document.getElementById('hp-sigla');
  const hpTitle = document.getElementById('hp-title');
  const hpBody = document.getElementById('hp-body');
  let activeTipEl = null;

  function positionPopover(clientX, clientY) {
    if (!popover || popover.classList.contains('hidden')) return;
    const pad = 14;
    const vw = window.innerWidth || 1280, vh = window.innerHeight || 720;
    const w = popover.offsetWidth || 280, h = popover.offsetHeight || 96;
    let left = clientX + pad;
    let top = clientY + pad;
    if (left + w + 8 > vw) left = Math.max(8, clientX - w - pad);
    if (top + h + 8 > vh) top = Math.max(8, clientY - h - pad);
    popover.style.left = `${Math.round(left)}px`;
    popover.style.top = `${Math.round(top)}px`;
  }
  function showCustomTip(sigla, title, body, clientX, clientY) {
    if (!popover) return;
    if (hpSigla) hpSigla.textContent = sigla;
    if (hpTitle) hpTitle.textContent = title;
    if (hpBody) hpBody.textContent = body;
    popover.classList.remove('hidden');
    positionPopover(clientX, clientY);
  }
  function showTip(el, clientX, clientY) {
    if (!popover || !el) return;
    const key = el.getAttribute('data-tip');
    const entry = TIP_DICT[key];
    if (!entry) return;
    activeTipEl = el;
    showCustomTip(entry[0], entry[1], entry[2], clientX, clientY);
  }
  function hideTip() {
    activeTipEl = null;
    if (popover) popover.classList.add('hidden');
  }
  document.addEventListener('mouseover', e => {
    if (e.target && e.target.id === 'canvas-lung') return;
    const target = e.target?.closest?.('[data-tip]');
    if (target) showTip(target, e.clientX || 200, e.clientY || 200);
    else if (activeTipEl) hideTip();
  });
  document.addEventListener('mousemove', e => {
    if (e.target && e.target.id === 'canvas-lung') return;
    if (activeTipEl) positionPopover(e.clientX || 200, e.clientY || 200);
  });
  document.addEventListener('mouseout', e => {
    if (!activeTipEl) return;
    const rel = e.relatedTarget?.closest?.('[data-tip]');
    if (!rel) hideTip();
  });
  document.addEventListener('scroll', hideTip, true);

  document.getElementById('sel-gas-color')?.addEventListener('change', () => updateUI());
  document.getElementById('btn-gas-toggle')?.addEventListener('click', e => {
    const b = document.getElementById('gas-live-body');
    if (!b) return;
    const hid = b.classList.toggle('hidden');
    e.target.textContent = hid ? '+' : '−';
  });

  function applyFontSize(sz) {
    const mode = (sz === 'lg' || sz === 'xl') ? sz : 'md';
    document.documentElement.classList.remove('fs-lg', 'fs-xl');
    if (mode === 'lg') document.documentElement.classList.add('fs-lg');
    else if (mode === 'xl') document.documentElement.classList.add('fs-xl');
    document.querySelectorAll('.fs-btn').forEach(b => { b.dataset.active = b.dataset.fs === mode ? 'true' : 'false'; });
    try { localStorage.setItem('vm_font_size', mode); } catch (_) {}
    drawLivingLung(0); drawWaveforms(); drawRightChart(); drawPleth();
  }
  document.querySelectorAll('.fs-btn').forEach(b => b.addEventListener('click', () => applyFontSize(b.dataset.fs)));
  try { const savedFs = localStorage.getItem('vm_font_size'); if (savedFs) applyFontSize(savedFs); } catch (_) {}

  document.getElementById('btn-theme')?.addEventListener('click', () => { document.documentElement.classList.toggle('light'); window.dispatchEvent(new Event('themechange')); });
  window.addEventListener('themechange', () => { drawLivingLung(0); drawWaveforms(); drawRightChart(); drawPleth(); });
  window.addEventListener('resize', () => { drawLivingLung(0); drawWaveforms(); drawRightChart(); drawPleth(); });

  let last = performance.now(), acc = 0, ticks = 0, spotsLit = false;
  function frame(now) {
    const dt = Math.min(0.06, (now - last) / 1000); last = now;
    if (state.running) {
      sim.animT += dt;
      acc += dt;
      while (acc >= DT) {
        stepPhysics(); acc -= DT; ticks++;
        if (ticks % 30 === 0) { updatePhysiology(0.32); updateUI(); }
        if (ticks % 100 === 0) { pushTrendPoint(); drawRightChart(); }
      }
      const activeNow = isGuideActive();
      if (spotsLit && !activeNow) { clearSpotlights(); spotsLit = false; }
      else if (!spotsLit && activeNow) { spotsLit = true; }
      drawLivingLung(dt);
      drawWaveforms();
      drawPleth();
    }
    requestAnimationFrame(frame);
  }
  syncVentControls(); syncInstructorControls(); updateRightLegend(); prewarm(10); updateUI();
  drawLivingLung(0); drawWaveforms(); drawRightChart(); drawPleth();
  requestAnimationFrame(frame);
})();
</script>
<script src="../assets/vm-controls-engine.js"></script>
</body>
</html>

```


## 9.4 aprv-basico/index.html (2,271 líneas)

_Simulador 2 · APRV Paso a Paso en 5 Pasos (Sano → SDRA → APRV + 4 Pilares, Liberación, Calculadora 4 Perillas, Corte 75% + Malla de Mead, Peligros)_

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>APRV Paso a Paso — Guía Visual desde la Fisiología</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    :root {
      --background: #0f141c; --card: #161d27; --content: #1d2633;
      --border: #2c384a; --card-border: #243040;
      --foreground: #eef3f9; --muted-foreground: #93a3b8;
      --primary: #38a3e8; --primary-foreground: #071926;
      --success: #2ec286; --warning: #e8a43a; --error: #eb5e5e;
      --chart-1: #38a3e8; --chart-2: #2ec286; --chart-3: #e8a43a;
      --chart-4: #eb5e5e; --chart-5: #a08bfa;
    }
    html.light {
      --background: #f3f6fa; --card: #ffffff; --content: #eef2f7;
      --border: #d7e0ec; --card-border: #e3eaf3;
      --foreground: #141c27; --muted-foreground: #55647a;
      --primary: #0f6cbd; --primary-foreground: #ffffff;
      --success: #168557; --warning: #b96e0e; --error: #c53a3a;
      --chart-1: #0f6cbd; --chart-2: #168557; --chart-3: #b96e0e;
      --chart-4: #c53a3a; --chart-5: #6b4ce6;
    }
    * { box-sizing: border-box; }
    /* Layout-locked typography scaling: root stays 16px so Tailwind spacing, widths, gaps & header NEVER shift! */
    html { font-size: 16px; scrollbar-gutter: stable; --fs: 1; }
    html.fs-lg { --fs: 1.13; }
    html.fs-xl { --fs: 1.25; }
    body { overflow-x: hidden; }
    .font-mono { font-variant-numeric: tabular-nums; }
    main * { min-width: 0; }
    html.fs-lg main .text-xs, html.fs-xl main .text-xs,
    html.fs-lg #hover-popover .text-xs, html.fs-xl #hover-popover .text-xs { font-size: calc(0.75rem * var(--fs)) !important; line-height: 1.38 !important; }
    html.fs-lg main .text-sm, html.fs-xl main .text-sm,
    html.fs-lg #hover-popover .text-sm, html.fs-xl #hover-popover .text-sm { font-size: calc(0.875rem * var(--fs)) !important; line-height: 1.4 !important; }
    html.fs-lg main .text-base, html.fs-xl main .text-base { font-size: calc(1rem * var(--fs)) !important; line-height: 1.35 !important; }
    html.fs-lg main .text-lg, html.fs-xl main .text-lg { font-size: calc(1.125rem * var(--fs)) !important; line-height: 1.28 !important; }
    html.fs-lg main [class*="text-[0."], html.fs-xl main [class*="text-[0."] { font-size: calc(0.76rem * var(--fs)) !important; line-height: 1.35 !important; }
    html.fs-lg #hover-popover, html.fs-xl #hover-popover { max-width: 24rem; }
    html.fs-lg header .text-xs { font-size: 0.81rem !important; }
    html.fs-xl header .text-xs { font-size: 0.85rem !important; }
    html.fs-lg header .text-sm { font-size: 0.94rem !important; }
    html.fs-xl header .text-sm { font-size: 1rem !important; }
    /* Anti-jitter heights on live animated text slots so screen NEVER bounces during breathing cycles */
    #l2-norm-txt, #l2-aprv-txt { min-height: 2.9em; display: flex; align-items: center; justify-content: center; }
    #l2-norm-phase, #l2-aprv-phase { min-width: 6.4rem; text-align: center; white-space: nowrap; flex-shrink: 0; }
    #stage-pill { white-space: nowrap; }
    #fx-body { min-height: 4.5em; }
    #feed-body { min-height: 3.8em; }
    #l4-alv-explain { min-height: 4.5em; }
    input[type="range"] { accent-color: var(--primary); height: 6px; border-radius: 999px; cursor: pointer; }
    .seg-btn { transition: background-color 0.15s, color 0.15s, border-color 0.15s, transform 0.1s; }
    .seg-btn[data-active="true"] {
      background: var(--primary); color: var(--primary-foreground); border-color: var(--primary);
    }
    .knob-card {
      background: var(--content); border: 1px solid var(--card-border);
      border-radius: 0.7rem; padding: 0.65rem 0.75rem; transition: border-color 0.18s, box-shadow 0.18s;
    }
    .knob-card:hover { border-color: var(--primary); }
    .knob-card.flash { border-color: var(--primary); box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary) 30%, transparent); }
    .mon-flash { animation: flashPulse 0.85s ease-out; }
    @keyframes flashPulse {
      0% { box-shadow: 0 0 0 2px var(--primary); }
      100% { box-shadow: 0 0 0 0 transparent; }
    }
    canvas { display: block; width: 100%; height: 100%; }
    #hover-popover {
      position: fixed; z-index: 9999; pointer-events: none; max-width: 320px;
      background: var(--card); border: 1.5px solid var(--primary);
      border-radius: 0.75rem; padding: 0.65rem 0.8rem;
      box-shadow: 0 14px 36px rgba(0,0,0,0.45);
    }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
  </style>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,700;1,800&family=Barlow:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&family=IBM+Plex+Mono:wght@500;600;700&family=Outfit:wght@600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../assets/vm-design-system.css" />
</head>
<body class="bg-[var(--background)] text-[var(--foreground)] antialiased m-0 p-0 min-h-screen flex flex-col text-sm">

  <!-- TOP NAVIGATION BAR -->
  <header class="shrink-0 bg-[var(--card)] border-b border-[var(--border)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
    <div class="flex items-center gap-2.5 min-w-0" data-tip="aprv_title">
      <div class="w-9 h-9 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center font-extrabold text-xs shrink-0">APRV</div>
      <div class="min-w-0">
        <div class="font-bold text-sm leading-tight truncate">APRV Paso a Paso · Desde la Fisiología</div>
        <div class="text-xs text-[var(--muted-foreground)] leading-tight truncate">Pasa el mouse sobre cualquier sigla o control para saber qué significa</div>
      </div>
    </div>

    <!-- 5 Clear Progressive Didactic Steps (Healthy Lung First -> SDRA -> APRV) -->
    <nav class="flex flex-wrap items-center gap-1 bg-[var(--content)] p-1 rounded-xl border border-[var(--border)]">
      <button class="seg-btn lvl-tab px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer" data-lvl="1" data-active="true" data-tip="step1">1 · Sano → SDRA · Origen</button>
      <button class="seg-btn lvl-tab px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer" data-lvl="2" data-active="false" data-tip="step2">2 · Liberación (Conv vs APRV)</button>
      <button class="seg-btn lvl-tab px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer" data-lvl="3" data-active="false" data-tip="step3">3 · 4 Perillas y Ciclo</button>
      <button class="seg-btn lvl-tab px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer" data-lvl="4" data-active="false" data-tip="step4">4 · Corte 75% (T baja)</button>
      <button class="seg-btn lvl-tab px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer" data-lvl="5" data-active="false" data-tip="step5">5 · Peligros y Qué Mover</button>
    </nav>

    <div class="flex flex-wrap items-center gap-1.5">
      <div class="flex items-center gap-0.5 bg-[var(--content)] p-0.5 rounded-lg border border-[var(--border)]" role="group" aria-label="Tamaño de letra" data-tip="font_size">
        <button class="seg-btn fs-btn px-2 py-0.5 text-xs font-bold rounded cursor-pointer" data-fs="md" data-active="true">A</button>
        <button class="seg-btn fs-btn px-2 py-0.5 text-xs font-bold rounded cursor-pointer" data-fs="lg" data-active="false">A+</button>
        <button class="seg-btn fs-btn px-2 py-0.5 text-xs font-bold rounded cursor-pointer" data-fs="xl" data-active="false">A++</button>
      </div>
      <button id="btn-slow" class="seg-btn px-2.5 py-1 text-xs font-medium rounded-lg border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-active="false" data-tip="slow_mo">🐢 Lento</button>
      <button id="btn-pause" class="px-2.5 py-1 text-xs font-medium rounded-lg border border-[var(--border)] bg-[var(--content)] hover:opacity-90 cursor-pointer" data-tip="pause">⏸ Pausar</button>
      <button id="btn-theme" class="px-2.5 py-1 text-xs font-medium rounded-lg border border-[var(--border)] bg-[var(--content)] hover:opacity-90 cursor-pointer" data-tip="theme">☀ / ☾</button>
      <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/aprv/" target="_blank" rel="noopener" class="px-2.5 py-1 text-xs font-bold rounded-lg border border-[var(--primary)] bg-[var(--content)] text-[var(--primary)] no-underline hover:opacity-90" data-tip="lab_pro">Simulador Pro ↗</a>
    </div>
  </header>

  <!-- 3-COLUMN PARALLEL WORKSPACE -->
  <main class="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3.5 p-3.5 items-start">

    <!-- =================================================================== -->
    <!-- COLUMN 1 (3/12): CRYSTAL-CLEAR PERILLAS & CONTROLS                  -->
    <!-- =================================================================== -->
    <aside class="lg:col-span-3 bg-[var(--card)] border border-[var(--border)] rounded-xl p-3.5 flex flex-col justify-between gap-3.5 min-w-0">
      <div class="space-y-3">
        <div class="pb-2.5 border-b border-[var(--card-border)]">
          <div id="ctrl-kicker" class="text-xs font-extrabold uppercase tracking-wider text-[var(--primary)]">Paso 1 · Base Fisiológica y Origen</div>
          <h2 id="ctrl-title" class="text-base font-bold mt-0.5 leading-snug">Primero Sano, luego SDRA y APRV</h2>
          <p id="ctrl-sub" class="text-xs text-[var(--muted-foreground)] leading-snug mt-1">Observa primero cómo respira un pulmón sano sin colapsar; luego cambia a SDRA para entender por qué nació APRV.</p>
        </div>

        <!-- STEP 1 CONTROLS: SANO FIRST -> SDRA -> APRV + 4 FOUNDATIONAL QUESTIONS -->
        <div id="ctrl-l1" class="space-y-3">
          <div class="space-y-1.5" data-tip="sano_vs_sdra">
            <div class="text-xs font-bold text-[var(--muted-foreground)]">1. Evolución del pulmón (empieza por el Sano)</div>
            <div class="space-y-1.5">
              <button class="seg-btn l1-state w-full text-left px-2.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer flex items-center justify-between gap-2" data-state="sano" data-active="true" data-tip="surfactante">
                <span><strong>① Pulmón Sano</strong> · Base normal</span>
                <span class="font-mono text-[0.72rem] opacity-85">Csr 75</span>
              </button>
              <button class="seg-btn l1-state w-full text-left px-2.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer flex items-center justify-between gap-2" data-state="sdra" data-active="false" data-tip="lung_type">
                <span><strong>② SDRA (VM Clásica)</strong> · Colapsa al espirar</span>
                <span class="font-mono text-[0.72rem] opacity-85">Csr 28</span>
              </button>
              <button class="seg-btn l1-state w-full text-left px-2.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer flex items-center justify-between gap-2" data-state="aprv" data-active="false" data-tip="por_que_aprv">
                <span><strong>③ SDRA en APRV</strong> · Presión sostenida</span>
                <span class="font-mono text-[0.72rem] opacity-85">Abierto</span>
              </button>
            </div>
          </div>

          <!-- Why Healthy First? Explicit Didactic Callout -->
          <div class="bg-[var(--content)] border-l-4 border-[var(--success)] rounded-r-lg p-2.5 text-xs space-y-1" data-tip="sano_vs_sdra">
            <div class="font-bold text-[var(--success)]">¿Por qué mirar el Pulmón Sano primero?</div>
            <p class="text-[var(--foreground)] leading-relaxed">
              Con <strong>surfactante sano</strong> el alvéolo queda abierto solo al espirar (<strong>no necesita APRV</strong>). Al activar <strong>SDRA</strong> ves qué se rompe: las bases pierden surfactante y colapsan en <strong>0.3–0.6 s</strong>. Ahí entiendes por qué APRV invierte el ciclo.
            </p>
          </div>

          <!-- 4 Clear Foundation Cards Selector -->
          <div class="space-y-1.5 pt-1 border-t border-[var(--card-border)]">
            <div class="text-xs font-bold text-[var(--muted-foreground)]">2. Los 4 pilares que debes dominar</div>
            <div class="grid grid-cols-2 gap-1.5">
              <button class="seg-btn l1-topic px-2 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-topic="que_es" data-active="true" data-tip="aprv_title">¿Qué es APRV?</button>
              <button class="seg-btn l1-topic px-2 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-topic="origen" data-active="false" data-tip="stock_downs">Origen (1987→)</button>
              <button class="seg-btn l1-topic px-2 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-topic="por_que" data-active="false" data-tip="por_que_aprv">¿Por qué nace?</button>
              <button class="seg-btn l1-topic px-2 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-topic="cuando" data-active="false" data-tip="condiciones_si">Cuándo SÍ / NO</button>
            </div>
          </div>
        </div>

        <!-- STEP 2 CONTROLS: CLASSIC VS APRV & RELEASE PHASE (HEALTHY FIRST!) -->
        <div id="ctrl-l2" class="hidden space-y-3">
          <div class="space-y-1.5" data-tip="sano_vs_sdra">
            <div class="text-xs font-bold text-[var(--muted-foreground)]">1. Estado del pulmón (Sano primero → luego SDRA)</div>
            <div class="grid grid-cols-2 gap-1.5">
              <button id="l2-healthy" class="seg-btn px-2.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-bold cursor-pointer" data-active="true">1° Pulmón Sano</button>
              <button id="l2-sick" class="seg-btn px-2.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-bold cursor-pointer" data-active="false">2° SDRA (Colapsa)</button>
            </div>
            <div id="l2-lung-hint" class="text-xs text-[var(--muted-foreground)] leading-snug">
              En <strong>Sano</strong> ambos modos mantienen abierta la malla. Toca <strong>2° SDRA</strong> para ver el colapso clásico vs. la protección de APRV.
            </div>
          </div>

          <div class="knob-card space-y-1.5" id="card-l2-high" data-tip="phigh">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-bold text-[var(--primary)]">P alta (PHigh)</span>
              <span class="font-mono font-extrabold text-sm text-[var(--primary)]"><span id="l2-v-high">28</span> <span class="text-xs font-normal">cmH₂O</span></span>
            </div>
            <input id="l2-in-high" type="range" min="14" max="34" step="1" value="28" class="w-full" />
            <div class="text-xs text-[var(--muted-foreground)] leading-snug"><strong>¿Qué responde?</strong> ¿Con cuánta presión mantengo expandido el pulmón?</div>
          </div>

          <div class="knob-card space-y-1.5" id="card-l2-gate" data-tip="tlow">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-bold text-[var(--warning)]">T baja · Liberación</span>
              <span class="font-mono font-extrabold text-sm text-[var(--warning)]"><span id="l2-v-gate">0.50</span> s</span>
            </div>
            <input id="l2-in-gate" type="range" min="0.20" max="1.30" step="0.05" value="0.50" class="w-full" />
            <div class="text-xs text-[var(--muted-foreground)] leading-snug"><strong>¿Qué responde?</strong> ¿Cuánto tiempo suelto la presión para que salga CO₂? (En SDRA prueba subir a <strong>1.10 s</strong>).</div>
          </div>

          <button id="btn-release-now" class="w-full py-2 px-3 rounded-lg bg-[var(--warning)] text-black font-bold text-xs cursor-pointer hover:opacity-90 flex items-center justify-center gap-1.5" data-tip="release_phase">
            ⚡ Ver Fase de Liberación ahora
          </button>

          <div class="bg-[var(--content)] border-l-4 border-[var(--warning)] rounded-r-lg p-2.5 text-xs space-y-1" data-tip="release_phase">
            <div class="font-bold text-[var(--warning)]">¿Qué es la "Fase de Liberación"?</div>
            <p class="text-[var(--foreground)] leading-relaxed">
              Es una <strong>espiración ultrabreve</strong>: la válvula se abre ~0.5 s, la presión cae y el aire sale rápido botando <strong>CO₂</strong>. Antes de que el alvéolo se aplaste, vuelve a subir a <strong>P alta</strong>.
            </p>
          </div>
        </div>

        <!-- STEP 3 CONTROLS: THE 4 KNOBS WITH EXACT QUESTIONS -->
        <div id="ctrl-l3" class="hidden space-y-2.5">
          <button id="btn-l3-example" class="w-full py-1.5 px-2.5 rounded-lg border border-[var(--primary)] bg-[var(--content)] text-[var(--primary)] font-bold text-xs cursor-pointer hover:opacity-90" data-tip="cycle_example">
            ↺ Cargar ejemplo guía (28 / 0 / 5.0 s / 0.5 s)
          </button>

          <div class="knob-card space-y-1" id="card-l3-ph" data-tip="phigh">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-bold text-[var(--primary)]">1. P alta (PHigh)</span>
              <span class="font-mono font-extrabold text-sm text-[var(--primary)]"><span id="l3-v-ph">28</span> <span class="text-xs font-normal">cmH₂O</span></span>
            </div>
            <input id="l3-ph" type="range" min="12" max="36" step="1" value="28" class="w-full" />
            <div class="text-xs text-[var(--muted-foreground)]">¿Con cuánta presión mantengo expandido el pulmón?</div>
          </div>

          <div class="knob-card space-y-1" id="card-l3-th" data-tip="thigh">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-bold text-[var(--success)]">2. T alta (THigh)</span>
              <span class="font-mono font-extrabold text-sm text-[var(--success)]"><span id="l3-v-th">5.0</span> s</span>
            </div>
            <input id="l3-th" type="range" min="2.0" max="10.0" step="0.5" value="5.0" class="w-full" />
            <div class="text-xs text-[var(--muted-foreground)]">¿Durante cuánto tiempo lo mantengo expandido?</div>
          </div>

          <div class="knob-card space-y-1" id="card-l3-pl" data-tip="plow">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-bold text-[var(--chart-5)]">3. P baja (PLow)</span>
              <span class="font-mono font-extrabold text-sm text-[var(--chart-5)]"><span id="l3-v-pl">0</span> <span class="text-xs font-normal">cmH₂O</span></span>
            </div>
            <input id="l3-pl" type="range" min="0" max="10" step="1" value="0" class="w-full" />
            <div class="text-xs text-[var(--muted-foreground)]">¿Hacia qué presión libero? (En TCAV se deja en <strong>0</strong>).</div>
          </div>

          <div class="knob-card space-y-1" id="card-l3-tl" data-tip="tlow">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-bold text-[var(--warning)]">4. T baja (TLow)</span>
              <span class="font-mono font-extrabold text-sm text-[var(--warning)]"><span id="l3-v-tl">0.50</span> s</span>
            </div>
            <input id="l3-tl" type="range" min="0.20" max="1.30" step="0.05" value="0.50" class="w-full" />
            <div class="text-xs text-[var(--muted-foreground)]">¿Cuánto tiempo permito que el pulmón se vacíe?</div>
          </div>

          <label class="flex items-center gap-2 text-xs bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2.5 cursor-pointer" data-tip="spont">
            <input id="l3-spont" type="checkbox" checked />
            <span><strong>Respiración espontánea</strong> del paciente encima de P alta</span>
          </label>
        </div>

        <!-- STEP 4 CONTROLS: 75% CUT MADE OBVIOUS (HEALTHY -> SDRA -> EPOC) -->
        <div id="ctrl-l4" class="hidden space-y-3">
          <div class="bg-[var(--content)] border-l-4 border-[var(--primary)] rounded-r-lg p-2.5 text-xs space-y-1" data-tip="tcav_75">
            <div class="font-bold text-[var(--primary)]">La regla del 75% en palabras simples</div>
            <p class="leading-relaxed">
              Al abrir la válvula, el aire sale con fuerza máxima (<strong>−60 L/min</strong>) y luego se frena. Si cortamos cuando aún sale fuerte (<strong>−45 L/min = 75%</strong>), <strong>queda aire adentro</strong> y el alvéolo no se aplasta.
            </p>
          </div>

          <div class="space-y-1.5" data-tip="tau">
            <div class="text-xs font-bold text-[var(--muted-foreground)]">1. Elige qué tan rápido se vacía el pulmón</div>
            <div class="grid grid-cols-1 gap-1.5">
              <button class="seg-btn l4-lung text-left px-2.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-tau="0.95" data-pef="60" data-name="Pulmón sano" data-active="false">
                <strong>① Pulmón sano</strong> · vaciamiento medio (τ = 0.75 s)
              </button>
              <button class="seg-btn l4-lung text-left px-2.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-tau="0.62" data-pef="60" data-name="SDRA rígido" data-active="true">
                <strong>② SDRA rígido (Meta 75%)</strong> · vacía rápido (τ = 0.45 s)
              </button>
              <button class="seg-btn l4-lung text-left px-2.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-tau="1.95" data-pef="44" data-name="EPOC obstruido" data-active="false">
                <strong>③ EPOC obstruido ⛔</strong> · vacía muy lento (τ = 1.55 s)
              </button>
            </div>
          </div>

          <div class="knob-card space-y-1.5" id="card-l4-tl" data-tip="tlow">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-bold text-[var(--warning)]">2. Duración T baja</span>
              <span class="font-mono font-extrabold text-sm text-[var(--warning)]"><span id="l4-v-tl">0.40</span> s</span>
            </div>
            <input id="l4-tl" type="range" min="0.20" max="1.30" step="0.05" value="0.40" class="w-full" />
            <div class="text-xs text-[var(--muted-foreground)]">Mueve <strong>T baja</strong> y mira la malla alveolar de abajo abrirse o aplastarse en vivo.</div>
          </div>

          <button id="btn-l4-auto75" class="w-full py-2 px-3 rounded-lg bg-[var(--success)] text-black font-bold text-xs cursor-pointer hover:opacity-90" data-tip="tcav_75">
            🎯 Auto-ajustar T baja al 75% exacto
          </button>
        </div>

        <!-- STEP 5 CONTROLS: 3 REAL DANGERS + PROBLEM MATRIX -->
        <div id="ctrl-l5" class="hidden space-y-3">
          <div class="space-y-1.5">
            <div class="text-xs font-bold text-[var(--muted-foreground)]">1. Elige un riesgo para verlo en la anatomía</div>
            <div class="space-y-1.5">
              <button class="seg-btn l5-danger w-full text-left px-2.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-d="psili" data-active="true" data-tip="psili">
                1. Esfuerzo violento del paciente (P-SILI)
              </button>
              <button class="seg-btn l5-danger w-full text-left px-2.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-d="copd" data-active="false" data-tip="copd_trap">
                2. EPOC / Asma (Atrapamiento aéreo)
              </button>
              <button class="seg-btn l5-danger w-full text-left px-2.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-d="heart" data-active="false" data-tip="heart_squeeze">
                3. Corazón apretado (↓ Presión arterial)
              </button>
            </div>
          </div>

          <div id="l5-ctrl-psili" class="knob-card space-y-1.5" data-tip="pmus">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-bold text-[var(--error)]">Fuerza del diafragma (Pmus)</span>
              <span class="font-mono font-extrabold text-sm text-[var(--error)]"><span id="l5-v-pmus">18</span> <span class="text-xs font-normal">cmH₂O</span></span>
            </div>
            <input id="l5-pmus" type="range" min="0" max="22" step="1" value="18" class="w-full" />
            <div class="text-xs text-[var(--muted-foreground)]">El ventilador marca <strong>28</strong>, pero el tirón del diafragma suma presión real sobre el alvéolo.</div>
          </div>

          <div id="l5-ctrl-copd" class="hidden knob-card space-y-1.5" data-tip="copd_trap">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-bold text-[var(--warning)]">Grado de obstrucción bronquial</span>
              <span class="font-mono font-extrabold text-sm text-[var(--warning)]"><span id="l5-v-obs">75</span>%</span>
            </div>
            <input id="l5-obs" type="range" min="10" max="95" step="5" value="75" class="w-full" />
            <div class="text-xs text-[var(--muted-foreground)]">Con bronquios cerrados, en 0.5 s el aire no alcanza a salir y el pulmón se hiperinfla.</div>
          </div>

          <div id="l5-ctrl-heart" class="hidden knob-card space-y-1.5" data-tip="heart_squeeze">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-bold text-[var(--primary)]">Presión alta (P alta)</span>
              <span class="font-mono font-extrabold text-sm text-[var(--primary)]"><span id="l5-v-ph">32</span> <span class="text-xs font-normal">cmH₂O</span></span>
            </div>
            <input id="l5-ph" type="range" min="16" max="36" step="1" value="32" class="w-full" />
            <div class="text-xs text-[var(--muted-foreground)]">Sube P alta y mira cómo el pulmón inflado aprieta la vena cava y el corazón derecho.</div>
          </div>

          <div class="space-y-1.5 pt-1 border-t border-[var(--card-border)]">
            <div class="text-xs font-bold text-[var(--muted-foreground)]">2. ¿Qué muevo si aparece este problema?</div>
            <div class="grid grid-cols-2 gap-1.5">
              <button class="seg-btn prob-btn px-2 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-prob="hypox" data-active="true">↓ Oxígeno</button>
              <button class="seg-btn prob-btn px-2 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-prob="hypercap" data-active="false">↑ CO₂</button>
              <button class="seg-btn prob-btn px-2 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-prob="collapse" data-active="false">Colapso</button>
              <button class="seg-btn prob-btn px-2 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-prob="overdist" data-active="false">Sobredist.</button>
              <button class="seg-btn prob-btn px-2 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-prob="hypo" data-active="false">↓ Presión</button>
              <button class="seg-btn prob-btn px-2 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--content)] text-xs font-semibold cursor-pointer" data-prob="drive" data-active="false">P-SILI</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Prev / Next Footer -->
      <div class="pt-2.5 border-t border-[var(--card-border)] flex items-center justify-between gap-2">
        <button id="btn-prev" class="px-3 py-1.5 text-xs font-semibold rounded-lg border border-[var(--border)] bg-[var(--content)] cursor-pointer disabled:opacity-40" disabled>← Anterior</button>
        <span id="step-counter" class="text-xs font-mono font-bold text-[var(--muted-foreground)]">Paso 1 / 5</span>
        <button id="btn-next" class="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] cursor-pointer">Siguiente →</button>
      </div>
    </aside>

    <!-- =================================================================== -->
    <!-- COLUMN 2 (6/12): VISUAL STAGE — DESIGNED TO UNDERSTAND IN 5 SECONDS -->
    <!-- =================================================================== -->
    <section class="lg:col-span-6 bg-[var(--card)] border border-[var(--border)] rounded-xl p-3.5 flex flex-col gap-3 min-w-0">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
        <span id="stage-title" class="text-sm font-bold">Base Fisiológica: Pulmón Sano → SDRA → APRV</span>
        <span id="stage-pill" class="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-[var(--content)] border border-[var(--border)]">① Pulmón Sano</span>
      </div>

      <!-- STAGE 1: HEALTHY LUNG FIRST -> SDRA -> APRV + 4 FOUNDATIONAL PILLARS -->
      <div id="stage-l1" class="space-y-3">
        <!-- Living Anatomical Thorax comparing Healthy -> SDRA -> APRV -->
        <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-xl p-2.5 space-y-2" data-tip="sano_vs_sdra">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs px-0.5">
            <span id="l1-base-title" class="font-bold text-[var(--success)]">① Pulmón Sano · Surfactante intacto y malla estable</span>
            <span id="l1-base-badge" class="font-mono font-bold text-xs px-2 py-0.5 rounded bg-[var(--card)] text-[var(--success)]">INSPIRA / ESPIRA SUAVE</span>
          </div>
          <div class="w-full h-[230px] rounded-lg overflow-hidden bg-[var(--background)]/40 border border-[var(--card-border)]">
            <canvas id="canvas-l1-base"></canvas>
          </div>
          <!-- 4-Card Live Physiology Contrast Strip -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div class="bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-2" data-tip="csr">
              <div class="text-[var(--muted-foreground)]">Distensibilidad (Csr)</div>
              <div id="l1-m-csr" class="font-mono font-extrabold text-sm text-[var(--success)]">75 mL/cmH₂O</div>
            </div>
            <div class="bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-2" data-tip="tau">
              <div class="text-[var(--muted-foreground)]">Constante τ (vaciado)</div>
              <div id="l1-m-tau" class="font-mono font-extrabold text-sm text-[var(--primary)]">0.48 s</div>
            </div>
            <div class="bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-2" data-tip="surfactante">
              <div class="text-[var(--muted-foreground)]">Surfactante / Bases</div>
              <div id="l1-m-surf" class="font-mono font-extrabold text-sm text-[var(--success)]">Intacto ✓</div>
            </div>
            <div class="bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-2" data-tip="shunt">
              <div class="text-[var(--muted-foreground)]">Shunt intrapulmonar</div>
              <div id="l1-m-shunt" class="font-mono font-extrabold text-sm text-[var(--success)]">2% (normal)</div>
            </div>
          </div>
        </div>

        <!-- 4-Pillar Didactic Card: Qué es · Origen · Por qué · Cuándo SÍ/NO -->
        <div id="l1-topic-card" class="bg-[var(--content)] border border-[var(--border)] rounded-xl p-3 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
            <span id="l1-topic-title" class="text-xs font-extrabold text-[var(--primary)]">¿Qué es APRV? (Airway Pressure Release Ventilation)</span>
            <span id="l1-topic-tag" class="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[var(--card)] border border-[var(--primary)] text-[var(--primary)]">Concepto Nuclear</span>
          </div>
          <div id="l1-topic-body" class="text-xs leading-relaxed text-[var(--foreground)] space-y-2"></div>
          <div id="l1-topic-foot" class="text-xs font-semibold text-[var(--muted-foreground)] pt-1.5 border-t border-[var(--card-border)]"></div>
        </div>
      </div>

      <!-- STAGE 2: Classic vs APRV Lungs + Release Phase Animation + Comparison Table -->
      <div id="stage-l2" class="hidden space-y-3">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-xl p-2.5 flex flex-col gap-1.5" data-tip="conv_vs_aprv">
            <div class="w-full flex items-center justify-between text-xs px-0.5">
              <span class="font-bold">Ventilación Convencional</span>
              <span id="l2-norm-phase" class="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--card)] text-[var(--muted-foreground)]">ESPIRACIÓN</span>
            </div>
            <div class="w-full h-[210px] rounded-lg overflow-hidden bg-[var(--background)]/40 border border-[var(--card-border)]">
              <canvas id="canvas-l2-norm"></canvas>
            </div>
            <div id="l2-norm-txt" class="text-xs text-center text-[var(--muted-foreground)]">Pasa ~75% del tiempo abajo (PEEP)</div>
          </div>

          <div class="bg-[var(--content)] border border-[var(--primary)]/60 rounded-xl p-2.5 flex flex-col gap-1.5" data-tip="release_phase">
            <div class="w-full flex items-center justify-between text-xs px-0.5">
              <span class="font-bold text-[var(--primary)]">APRV (Malla Abierta + Liberación)</span>
              <span id="l2-aprv-phase" class="font-mono font-bold text-xs px-1.5 py-0.5 rounded bg-[var(--card)] text-[var(--success)]">FASE ALTA</span>
            </div>
            <div class="w-full h-[210px] rounded-lg overflow-hidden bg-[var(--background)]/40 border border-[var(--primary)]/30">
              <canvas id="canvas-l2-aprv"></canvas>
            </div>
            <div id="l2-aprv-txt" class="text-xs text-center font-semibold">91% del tiempo abierto · liberación breve</div>
          </div>
        </div>

        <div class="h-[145px] rounded-xl border border-[var(--card-border)] overflow-hidden" data-tip="release_phase">
          <canvas id="canvas-l2"></canvas>
        </div>

        <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-xl p-2.5 overflow-x-auto" data-tip="conv_vs_aprv">
          <div class="text-xs font-bold mb-1.5 text-[var(--primary)]">Cambio de Modelo Mental: Convencional vs. APRV</div>
          <table class="w-full text-xs border-collapse">
            <thead>
              <tr class="text-[var(--muted-foreground)] border-b border-[var(--border)]">
                <th class="text-left py-1 pr-2">Característica</th>
                <th class="text-left py-1 pr-2">Ventilación Convencional</th>
                <th class="text-left py-1 text-[var(--primary)]">APRV</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--card-border)]">
              <tr><td class="py-1 pr-2 font-semibold">Fase predominante</td><td class="py-1 pr-2 text-[var(--muted-foreground)]">Espiratoria (abajo)</td><td class="py-1 font-semibold">Presión alta (~90% arriba)</td></tr>
              <tr><td class="py-1 pr-2 font-semibold">Cómo bota CO₂</td><td class="py-1 pr-2 text-[var(--muted-foreground)]">Espiración larga clásica</td><td class="py-1 font-semibold text-[var(--warning)]">Liberaciones breves (T baja) + espontánea</td></tr>
              <tr><td class="py-1 pr-2 font-semibold">Estabilidad alveolar</td><td class="py-1 pr-2 text-[var(--muted-foreground)]">Depende solo de PEEP</td><td class="py-1 font-semibold text-[var(--success)]">Presión sostenida + corte precoz</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- STAGE 3: 4 KNOBS CURVE + LIVE CYCLE CALCULATOR -->
      <div id="stage-l3" class="hidden space-y-3">
        <div class="h-[310px] rounded-xl border border-[var(--card-border)] overflow-hidden" data-tip="paw_curve">
          <canvas id="canvas-l3"></canvas>
        </div>

        <div class="bg-[var(--content)] border border-[var(--border)] rounded-xl p-3 space-y-2" data-tip="cycle_calc">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs font-bold text-[var(--primary)]">Calculadora en Vivo del Ciclo APRV</span>
            <span id="l3-calc-summary" class="text-xs font-mono text-[var(--muted-foreground)]">28 / 0 / 5.0 s / 0.50 s</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div class="bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-2" data-tip="t_ciclo">
              <div class="text-xs text-[var(--muted-foreground)]">Duración ciclo</div>
              <div id="calc-tcyc" class="font-mono font-extrabold text-base">5.50 s</div>
              <div id="calc-tcyc-f" class="text-xs font-mono text-[var(--muted-foreground)]">5.0 + 0.50</div>
            </div>
            <div class="bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-2" data-tip="fr_rel">
              <div class="text-xs text-[var(--muted-foreground)]">Liberaciones / min</div>
              <div id="calc-fr" class="font-mono font-extrabold text-base text-[var(--warning)]">10.9 /m</div>
              <div id="calc-fr-f" class="text-xs font-mono text-[var(--muted-foreground)]">60 / 5.50</div>
            </div>
            <div class="bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-2" data-tip="pct_thigh">
              <div class="text-xs text-[var(--muted-foreground)]">% Tiempo en P alta</div>
              <div id="calc-pct" class="font-mono font-extrabold text-base text-[var(--success)]">90.9%</div>
              <div id="calc-pct-f" class="text-xs font-mono text-[var(--muted-foreground)]">5.0 / 5.50</div>
            </div>
            <div class="bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-2" data-tip="p_media">
              <div class="text-xs text-[var(--muted-foreground)]">P media teórica</div>
              <div id="calc-pm" class="font-mono font-extrabold text-base text-[var(--primary)]">25.5</div>
              <div id="calc-pm-f" class="text-xs font-mono text-[var(--muted-foreground)]">cmH₂O</div>
            </div>
          </div>
        </div>
      </div>

      <!-- STAGE 4: FLOW CUT 75% IN REAL L/MIN + LIVE ALVEOLUS BELOW! -->
      <div id="stage-l4" class="hidden space-y-3">
        <div class="grid grid-cols-3 gap-2 text-xs">
          <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2" data-tip="pef">
            <span class="font-bold text-[var(--primary)]">① Sale rápido</span>
            <div class="text-[var(--muted-foreground)]">Pico inicial: <strong id="l4-b-pef" class="text-[var(--foreground)]">−60 L/min</strong></div>
          </div>
          <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2" data-tip="tcav_75">
            <span class="font-bold text-[var(--warning)]">② Cortamos aquí</span>
            <div class="text-[var(--muted-foreground)]">Flujo final: <strong id="l4-b-cut" class="text-[var(--foreground)]">−45 L/min</strong></div>
          </div>
          <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2" data-tip="tcav_75">
            <span class="font-bold text-[var(--success)]">③ División exacta</span>
            <div id="l4-b-math" class="font-mono font-bold text-[var(--success)]">45 / 60 = 75%</div>
          </div>
        </div>

        <div class="h-[240px] rounded-xl border border-[var(--card-border)] overflow-hidden" data-tip="flow_curve">
          <canvas id="canvas-l4-flow"></canvas>
        </div>

        <div class="bg-[var(--content)] border border-[var(--border)] rounded-xl p-3 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center" data-tip="auto_peep">
          <div class="sm:col-span-6 flex flex-col gap-1">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold">Malla Alveolar Microscópica (Mead)</span>
              <span id="l4-alv-lbl" class="font-mono font-extrabold text-[var(--success)]">MALLA ABIERTA ✓</span>
            </div>
            <div class="w-full h-[170px] rounded-lg overflow-hidden bg-[var(--background)]/50 border border-[var(--card-border)]">
              <canvas id="canvas-l4-mesh"></canvas>
            </div>
          </div>
          <div class="sm:col-span-6 space-y-2 text-xs">
            <div class="flex items-center justify-between">
              <span class="font-bold">Colchón interno (Auto-PEEP)</span>
              <span id="l4-ipeep-val" class="font-mono font-extrabold text-sm text-[var(--success)]">21.0 cmH₂O</span>
            </div>
            <div class="h-3 rounded-full bg-[var(--card)] border border-[var(--border)] overflow-hidden">
              <div id="l4-ipeep-bar" class="h-full transition-all duration-150" style="width:75%;background:var(--success)"></div>
            </div>
            <p id="l4-alv-explain" class="leading-relaxed text-[var(--foreground)]">
              Aunque programaste <strong>P baja = 0</strong>, la presión dentro de la malla alveolar <strong>NO llega a 0</strong> porque cerramos la salida al 75%. Las paredes hexagonales compartidas se sostienen entre sí sin colapsar.
            </p>
            <div class="text-[var(--muted-foreground)]">
              <strong class="text-[var(--foreground)]">Capilares:</strong> <span id="l4-cap-txt">Sangre se oxigena en rojo brillante alrededor de los hexágonos abiertos.</span>
            </div>
          </div>
        </div>
      </div>

      <!-- STAGE 5: ANATOMICAL DANGER VIEW + INTERACTIVE PROBLEM -> VARIABLE GUIDE -->
      <div id="stage-l5" class="hidden space-y-3">
        <div class="h-[330px] rounded-xl border border-[var(--card-border)] overflow-hidden bg-[var(--background)]/40" data-tip="anatomy_dangers">
          <canvas id="canvas-l5"></canvas>
        </div>

        <div id="prob-card" class="bg-[var(--content)] border border-[var(--border)] rounded-xl p-3 space-y-1.5" data-tip="problem_matrix">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span id="prob-title" class="text-xs font-extrabold text-[var(--primary)]">Problema: Hipoxemia (↓ O₂)</span>
            <span id="prob-vars" class="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[var(--card)] border border-[var(--primary)] text-[var(--primary)]">Evaluar: FiO₂ · P alta · T alta · T baja</span>
          </div>
          <p id="prob-body" class="text-xs leading-relaxed text-[var(--foreground)]">
            Aumenta el reclutamiento y la presión media (subir P alta o estirar T alta) y verifica que T baja no esté dejando colapsar las bases. No subas presiones sin vigilar el corazón derecho.
          </p>
          <div id="prob-avoid" class="text-xs font-semibold text-[var(--warning)]">
            ⚠ Recuerda: APRV no reemplaza automáticamente el decúbito prono ni la ventilación protectora convencional en SDRA grave.
          </div>
        </div>

        <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg px-3 py-2 text-xs text-[var(--muted-foreground)] leading-snug">
          <strong class="text-[var(--foreground)]">Evidencia y origen:</strong> Stock &amp; Downs (1987, descripción original) · Habashi (2005, TCAV™ 75% PEF) · Zhou et al. (2017, ECA SDRA) · Ganesan (2018, alerta pediátrica) · Ibarra-Estrada (2022, COVID-19).
        </div>
      </div>
    </section>

    <!-- =================================================================== -->
    <!-- COLUMN 3 (3/12): LIVE CHANGE EXPLAINER + EFFECTS IN REAL TIME       -->
    <!-- =================================================================== -->
    <aside class="lg:col-span-3 bg-[var(--card)] border border-[var(--border)] rounded-xl p-3.5 flex flex-col justify-between gap-3 min-w-0">
      <div class="space-y-3">
        <!-- ALWAYS-VISIBLE LIVE CHANGE EXPLAINER -->
        <div id="change-feed" class="bg-[var(--content)] border-2 border-[var(--primary)]/60 rounded-xl p-2.5 space-y-1.5" data-tip="live_feed">
          <div class="flex items-center justify-between gap-1">
            <span class="text-xs font-extrabold text-[var(--primary)]">⚡ Qué pasó con tu cambio</span>
            <span id="feed-badge" class="text-xs font-mono font-bold px-1.5 py-0.5 rounded bg-[var(--card)] text-[var(--muted-foreground)]">Inicio</span>
          </div>
          <div id="feed-body" class="text-xs leading-relaxed text-[var(--foreground)]">
            Mueve cualquier perilla o botón de la izquierda y aquí te explicaré paso a paso <strong>qué cambió</strong> y <strong>dónde mirarlo</strong>.
          </div>
        </div>

        <div class="pb-1 border-b border-[var(--card-border)] flex items-center justify-between">
          <span class="text-xs font-bold">Efectos en el Paciente</span>
          <span id="fx-status-dot" class="text-xs font-mono font-bold text-[var(--success)]">● Estable</span>
        </div>

        <!-- 4 Clean Live Gauges with Hover Tips -->
        <div class="space-y-2">
          <div id="card-fx-o2" class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2 space-y-1" data-tip="spo2">
            <div class="flex justify-between text-xs"><span class="text-[var(--muted-foreground)]">Oxigenación (SpO₂)</span><span id="fx-o2-val" class="font-mono font-bold">96%</span></div>
            <div class="h-2 rounded-full bg-[var(--card)] overflow-hidden"><div id="fx-o2-bar" class="h-full transition-all duration-150" style="width:90%;background:var(--chart-1)"></div></div>
          </div>

          <div id="card-fx-co2" class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2 space-y-1" data-tip="paco2">
            <div class="flex justify-between text-xs"><span class="text-[var(--muted-foreground)]">Limpieza CO₂ (PaCO₂)</span><span id="fx-co2-val" class="font-mono font-bold">42 mmHg</span></div>
            <div class="h-2 rounded-full bg-[var(--card)] overflow-hidden"><div id="fx-co2-bar" class="h-full transition-all duration-150" style="width:74%;background:var(--chart-2)"></div></div>
          </div>

          <div id="card-fx-pef" class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2 space-y-1" data-tip="tcav_75">
            <div class="flex justify-between text-xs"><span class="text-[var(--muted-foreground)]">Corte salida (% PEF)</span><span id="fx-pef-val" class="font-mono font-bold">67%</span></div>
            <div class="h-2 rounded-full bg-[var(--card)] overflow-hidden"><div id="fx-pef-bar" class="h-full transition-all duration-150" style="width:67%;background:var(--success)"></div></div>
          </div>

          <div id="card-fx-safe" class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2 space-y-1" data-tip="safety">
            <div class="flex justify-between text-xs"><span class="text-[var(--muted-foreground)]">Seguridad Pulmón / Corazón</span><span id="fx-safe-val" class="font-mono font-bold">MAP 76</span></div>
            <div class="h-2 rounded-full bg-[var(--card)] overflow-hidden"><div id="fx-safe-bar" class="h-full transition-all duration-150" style="width:82%;background:var(--success)"></div></div>
          </div>
        </div>

        <!-- Plain-Spanish Live Clinical Verdict -->
        <div id="fx-card" class="bg-[var(--content)] border border-[var(--border)] rounded-xl p-2.5 space-y-1">
          <div id="fx-title" class="text-xs font-extrabold text-[var(--success)]">Estado actual</div>
          <p id="fx-body" class="text-xs leading-relaxed text-[var(--foreground)]"></p>
        </div>
      </div>

      <!-- Mental Model Takeaway -->
      <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2.5 text-xs text-[var(--muted-foreground)] leading-snug">
        <strong class="text-[var(--foreground)]">Idea para recordar:</strong> <span id="fx-tip"></span>
      </div>
    </aside>
  </main>

  <!-- MOUSE-HOVER FLOATING POPOVER (ALWAYS STARTS WITH SIGLA!) -->
  <div id="hover-popover" class="hidden">
    <div class="flex items-center gap-1.5 mb-1">
      <span id="hp-sigla" class="px-1.5 py-0.5 rounded font-mono text-xs font-extrabold bg-[var(--primary)] text-[var(--primary-foreground)] shrink-0"></span>
      <span id="hp-title" class="font-bold text-xs text-[var(--primary)] leading-tight"></span>
    </div>
    <div id="hp-body" class="text-xs text-[var(--foreground)] leading-snug"></div>
  </div>

<script>
(() => {
  'use strict';

  const st = {
    lvl: 1, running: true, slowMo: false, t: 0,
    l1State: 'sano', l1Topic: 'que_es',
    l2Sick: false, l2High: 28, l2Gate: 0.50,
    l3Ph: 28, l3Th: 5.0, l3Tl: 0.50, l3Pl: 0, l3Spont: true,
    l4Tau: 0.62, l4Pef: 60, l4Name: 'SDRA rígido', l4Tl: 0.40,
    l5Danger: 'psili', l5Pmus: 18, l5Obs: 75, l5Ph: 32,
    l5Prob: 'hypox'
  };
  const L4_RAMP = 0.22;
  const l4Decay = (tl, tau) => Math.exp(-Math.max(0.02, tl - L4_RAMP) / tau);

  const LVL_META = {
    1: {
      kicker: 'Paso 1 · Base Fisiológica y Origen',
      title: 'Primero Sano, luego SDRA y APRV',
      sub: 'Empieza mirando cómo un pulmón sano queda abierto solo; luego pasa a SDRA para entender qué es APRV, su origen y cuándo se plantea.',
      stage: 'Base Fisiológica en Vivo: Pulmón Sano → SDRA → APRV',
      tip: 'Un pulmón sano no necesita APRV. APRV nace para el SDRA reclutable donde el alvéolo tarda segundos en abrirse y colapsa en 0.4 s.'
    },
    2: {
      kicker: 'Paso 2 · Cambiar el Modelo Mental',
      title: '¿Qué es la Liberación de Presión?',
      sub: 'Compáralo primero en Pulmón Sano y luego en SDRA: el pulmón vive inflado arriba (~90%) y libera brevemente para botar CO₂.',
      stage: 'Comparación en Vivo: Convencional vs. APRV (y su Fase de Liberación)',
      tip: 'APRV es una CPAP alta prolongada con caídas ultracortas de presión (liberaciones) para eliminar CO₂ sin colapsar el alvéolo.'
    },
    3: {
      kicker: 'Paso 3 · Las 4 Perillas Fundamentales',
      title: 'Presión Alta, Tiempos y Ciclo',
      sub: 'Cada perilla responde una pregunta simple. Mueve cualquiera y mira cambiar la curva y la calculadora en vivo del ciclo.',
      stage: 'Curva de Presión APRV + Calculadora en Vivo del Ciclo',
      tip: 'P alta = cuánto inflo · T alta = cuánto sostengo · P baja = a dónde libero (0) · T baja = cuánto dejo salir.'
    },
    4: {
      kicker: 'Paso 4 · Entender T baja sin Enredos',
      title: '¿Por qué cortar la salida al 75%?',
      sub: 'Arriba ves la velocidad con que sale el aire (L/min). Abajo ves cuánto aire quedó adentro de la malla alveolar.',
      stage: 'Velocidad de Salida del Aire (L/min) + Malla Alveolar en Vivo',
      tip: 'Cortar al 75% de −60 L/min (−45 L/min) deja aire adentro (Auto-PEEP) para que el alvéolo no se aplaste.'
    },
    5: {
      kicker: 'Paso 5 · Riesgos Reales y Toma de Decisiones',
      title: '3 Peligros Anatómicos y Qué Mover',
      sub: 'Observa en el pulmón, diafragma y corazón qué pasa cuando APRV daña al paciente, y revisa qué variable ajustar.',
      stage: 'Anatomía en Vivo: Pulmón, Diafragma y Corazón en APRV',
      tip: 'Nunca modifiques una perilla aislada: evalúa siempre O₂, CO₂, esfuerzo del paciente (P-SILI) y presión arterial.'
    }
  };

  const TOPICS_L1 = {
    que_es: {
      title: '¿Qué es APRV? (Airway Pressure Release Ventilation)',
      tag: 'Definición Clara',
      body: `
        <p>Es un modo de ventilación invasiva que <strong>invierte el ciclo clásico</strong>: en vez de pasar la mayor parte del tiempo abajo en PEEP y subir brevemente para meter aire, <strong>mantiene el pulmón arriba en una CPAP alta (P alta) durante el 85–90% del ciclo</strong>.</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div class="bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-2">
            <strong class="text-[var(--primary)]">1. Presión sostenida (O₂)</strong>
            <div class="text-[var(--muted-foreground)] mt-0.5">Mantiene reclutados los alvéolos lentos sin elevar picos de presión y permite <strong>respiración espontánea</strong> encima.</div>
          </div>
          <div class="bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-2">
            <strong class="text-[var(--warning)]">2. Liberación ultrabreve (CO₂)</strong>
            <div class="text-[var(--muted-foreground)] mt-0.5">Cae brevemente hacia <strong>P baja</strong> (~0.4–0.6 s) para barrer CO₂ y corta antes de que el alvéolo colapse.</div>
          </div>
        </div>`,
      foot: '💡 Resumen en 1 frase: CPAP alta prolongada para oxigenar + liberaciones ultracortas para barrer CO₂.'
    },
    origen: {
      title: 'Origen e Historia: de 1987 al protocolo TCAV™ actual',
      tag: 'Stock & Downs 1987 → Habashi',
      body: `
        <div class="space-y-1.5">
          <div class="bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-2">
            <strong class="text-[var(--primary)]">1987 · Stock y Downs (Nacimiento del APRV):</strong>
            <span> Lo diseñaron para ventilar pacientes con injuria pulmonar <strong>sin generar picos altos de presión</strong> (barotrauma) y permitiendo que el paciente siguiera respirando espontáneamente gracias a una válvula espiratoria activa ("flotante").</span>
          </div>
          <div class="bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-2">
            <strong class="text-[var(--success)]">2005–presente · Habashi y Nieman (Método TCAV™):</strong>
            <span> Transformaron el ajuste de <strong>T baja</strong> en una herramienta personalizada mirando la curva de flujo espiratorio: cortar la espiración al <strong>75% del flujo pico (PEF)</strong> para crear un colchón interno (Auto-PEEP) que impide el colapso cíclico.</span>
          </div>
        </div>`,
      foot: '📚 Evidencia: Zhou et al. (2017) mostró beneficio en SDRA adulto, pero Ganesan (2018) e Ibarra-Estrada (2022) recordaron que mal titulado puede dañar.'
    },
    por_que: {
      title: '¿Por qué se plantea? La paradoja viscoelástica del SDRA',
      tag: 'El Problema Fisiológico',
      body: `
        <p>En un <strong>pulmón sano</strong> el surfactante mantiene los alvéolos abiertos en espiración. En el <strong>SDRA</strong> ocurre la trampa opuesta que explica por qué se plantea APRV:</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div class="bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-2">
            <strong class="text-[var(--error)]">⏳ Tardan en abrirse (2–10 s)</strong>
            <div class="text-[var(--muted-foreground)] mt-0.5">El parénquima edematoso es viscoelástico (fenómeno <em>creep</em>): en 1 s de inspiración clásica muchos alvéolos dorsales no alcanzan a abrirse.</div>
          </div>
          <div class="bg-[var(--card)] border border-[var(--card-border)] rounded-lg p-2">
            <strong class="text-[var(--warning)]">⚡ Colapsan en milisegundos (0.3–0.6 s)</strong>
            <div class="text-[var(--muted-foreground)] mt-0.5">Sin surfactante y con constante τ muy corta, en 2–3 s de espiración clásica las bases se aplastan en cada ciclo (<strong>atelectrauma</strong> y <em>shunt</em>).</div>
          </div>
        </div>`,
      foot: '🔑 Solución que propone APRV: dar MUCHO tiempo arriba para abrir (T alta) y MUY POCO tiempo abajo (T baja) para no dejar colapsar.'
    },
    cuando: {
      title: '¿En qué condiciones SÍ se plantea APRV y en cuáles NO?',
      tag: 'Indicaciones vs. Contraindicaciones',
      body: `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div class="bg-[var(--card)] border-l-4 border-[var(--success)] rounded-r-lg p-2 space-y-1" data-tip="condiciones_si">
            <strong class="text-[var(--success)]">✅ Cuándo SÍ se plantea</strong>
            <ul class="list-disc pl-4 space-y-0.5 text-[var(--foreground)]">
              <li><strong>SDRA moderado-severo reclutable</strong> (edema difuso bilateral, hipoxemia refractaria).</li>
              <li><strong>Obesidad mórbida o PIA elevada</strong> (pancreatitis, ascitis: vence colapso basal).</li>
              <li><strong>Trauma torácico / contusión</strong> o atelectasia compresiva con VD sano y drive controlable.</li>
            </ul>
          </div>
          <div class="bg-[var(--card)] border-l-4 border-[var(--error)] rounded-r-lg p-2 space-y-1" data-tip="condiciones_no">
            <strong class="text-[var(--error)]">⛔ Cuándo NO plantearlo</strong>
            <ul class="list-disc pl-4 space-y-0.5 text-[var(--foreground)]">
              <li><strong>EPOC exacerbado / Asma grave</strong> (τ larga → atrapamiento aéreo letal).</li>
              <li><strong>Falla de VD / Cor pulmonale</strong> o hipertensión intracraneana descompensada.</li>
              <li><strong>SDRA focal no reclutable</strong> (lóbulo consolidado) o <strong>esfuerzo violento (P-SILI)</strong>.</li>
            </ul>
          </div>
        </div>`,
      foot: '⚠ Consenso UCI: NO es primera línea rutinaria ni reemplaza prono/ventilación protectora; es herramienta fisiológica para fenotipos reclutables.'
    }
  };

  const PROBLEMS = {
    hypox: {
      title: 'Problema: Hipoxemia (↓ O₂ / SpO₂ baja)',
      vars: 'Evaluar: FiO₂ · P alta · T alta · T baja',
      body: 'Para mejorar oxigenación se busca mayor reclutamiento y presión media: subir FiO₂, aumentar P alta (+2 cmH₂O), alargar T alta (+0.5–1 s) o acortar T baja si había colapso basal.',
      avoid: '⚠ Vigila siempre la presión arterial (MAP) y el corazón derecho al subir presiones; APRV no reemplaza el prono en SDRA severo.'
    },
    hypercap: {
      title: 'Problema: Hipercapnia (↑ CO₂ / acidosis)',
      vars: 'Evaluar: T alta · Volumen liberado · Respiración espontánea',
      body: 'Para barrer más CO₂ necesitas más liberaciones por minuto: acorta T alta (ej. de 5 s a 4 s) o permite respiración espontánea suave sobre P alta.',
      avoid: '⛔ Trampa clásica: NO alargues T baja hasta que el flujo llegue a 0 L/min para botar CO₂, porque colapsas el pulmón.'
    },
    collapse: {
      title: 'Problema: Desreclutamiento (Colapso alveolar)',
      vars: 'Evaluar: T baja · P alta',
      body: 'Si las bases colapsan en cada ciclo, T baja está dejando salir demasiado aire (<50% PEF). Acorta T baja en pasos de 0.05 s hasta cortar cerca del 75% del pico espiratorio.',
      avoid: '⚠ También evita desconectar el circuito sin pinzar el tubo: se pierde en 1 segundo todo el reclutamiento.'
    },
    overdist: {
      title: 'Problema: Sobredistensión pulmonar',
      vars: 'Evaluar: P alta · Volumen liberado · Esfuerzo espontáneo',
      body: 'Si P alta es excesiva o el pulmón es focal/no reclutable, los alvéolos sanos se estiran demasiado, comprimen capilares, sube el CO₂ y baja el gasto cardíaco. Reduce P alta.',
      avoid: '⚠ Si el pulmón es consolidado focal y no recluta con P alta, conviene salir de APRV a ventilación protectora convencional.'
    },
    hypo: {
      title: 'Problema: Hipotensión (↓ MAP / ↓ Gasto cardíaco)',
      vars: 'Evaluar: Presión media (P alta / T alta) · Volemia · Ventrículo derecho',
      body: 'Una presión media muy alta aprieta la vena cava y frena la llegada de sangre al corazón derecho. Evalúa volemia (ecocardiografía), baja P alta o permite respiración espontánea suave.',
      avoid: '⛔ Cuidado con la "PaO₂ bonita" con caída del gasto cardíaco: oxigena menos a los tejidos aunque SpO₂ se vea bien.'
    },
    drive: {
      title: 'Problema: Esfuerzo inspiratorio excesivo (P-SILI)',
      vars: 'Evaluar: Drive respiratorio · Analgosedación · Soporte',
      body: 'Si el paciente jala aire con mucha fuerza (fiebre, dolor, acidosis) encima de P alta, la presión real sobre el alvéolo (Ptp) se dispara por encima de 35–45 cmH₂O y lesiona el pulmón.',
      avoid: '⛔ Trata fiebre/acidosis y titula analgosedación; si no se controla, pasar a ventilación controlada protectora.'
    }
  };

  // 100% Acronym-first Hover Popover Dictionary
  const TIP_DICT = {
    aprv_title: ['APRV', 'Airway Pressure Release Ventilation', 'Ventilación por Liberación de Presión en la Vía Aérea: mantiene el pulmón inflado ~90% del ciclo y libera presión brevemente para eliminar CO₂.'],
    step1: ['PASO 1', 'Sano → SDRA · Origen y Condiciones', 'Empieza por el Pulmón Sano para ver qué se rompe en SDRA, qué es APRV, quién lo creó (1987→TCAV™), por qué se plantea y cuándo SÍ o NO usarlo.'],
    step2: ['PASO 2', 'Modelo Mental y Liberación', 'Compara la ventilación clásica con APRV (primero Sano, luego SDRA) y muestra qué es exactamente la "fase de liberación de presión".'],
    step3: ['PASO 3', 'Las 4 Perillas y el Ciclo', 'Aprende qué pregunta responde cada perilla (P alta, T alta, P baja, T baja) y ve el cálculo automático del ciclo.'],
    step4: ['PASO 4', 'Corte al 75% (Regla TCAV)', 'Muestra en L/min reales cómo se frena la salida del aire y cómo queda aire adentro de la malla alveolar al cortar al 75%.'],
    step5: ['PASO 5', 'Peligros y Guía de Bolsillo', 'Anatomía interactiva de los 3 riesgos (P-SILI, EPOC, Corazón) más la tabla "¿qué variable muevo según el problema?".'],
    sano_vs_sdra: ['SANO → SDRA', '¿Por qué partir por el Pulmón Sano?', 'Para entender una terapia primero ves el estado normal: el pulmón sano tiene surfactante y NO colapsa. Al compararlo con SDRA entiendes de inmediato por qué APRV sostiene la presión arriba.'],
    surfactante: ['SURFACTANTE', 'Estabilidad Alveolar (Ley de Laplace)', 'Reduce la tensión superficial alveolar (P = 2T/r). Intacto en pulmón sano mantiene abiertos los alvéolos; en SDRA el exudado lo inactiva y las bases colapsan al espirar.'],
    csr: ['Csr', 'Distensibilidad del Sistema Respiratorio', 'Volumen que entra por cada cmH₂O de presión. Normal: 60–100 mL/cmH₂O. En SDRA cae a 20–35 mL/cmH₂O ("pulmón pequeño y rígido").'],
    shunt: ['SHUNT', 'Cortocircuito Intrapulmonar (V/Q = 0)', 'Sangre venosa que atraviesa alvéolos colapsados sin recibir oxígeno. En pulmón sano es <5%; en SDRA sube a 30–50% causando hipoxemia refractaria.'],
    stock_downs: ['ORIGEN 1987', 'Stock & Downs → Habashi TCAV™', 'Stock y Downs (1987) crearon APRV para ventilar sin picos altos manteniendo respiración espontánea; Habashi y Nieman (2005+) añadieron el corte dinámico al 75% del PEF.'],
    por_que_aprv: ['VISCOELASTICIDAD', '¿Por qué se plantea APRV?', 'En SDRA los alvéolos enfermos tardan 2–10 s en reclutarse (fenómeno creep), pero colapsan en 0.3–0.6 s. APRV da mucho tiempo arriba y muy poco abajo.'],
    condiciones_si: ['INDICACIONES', 'Cuándo SÍ considerar APRV', 'SDRA moderado-severo reclutable (edema difuso), obesidad mórbida, hipertensión intraabdominal (PIA alta), contusión pulmonar o rescate en hipoxemia refractaria.'],
    condiciones_no: ['CONTRAINDICACIONES', 'Cuándo NO usar APRV', 'EPOC exacerbado o asma severa (atrapamiento aéreo), falla de VD / cor pulmonale, HIC descompensada, SDRA focal consolidado no reclutable o P-SILI incontrolable.'],
    font_size: ['A / A+ / A++', 'Tamaño de Letra', 'Agranda o reduce el tamaño del texto en toda la pantalla sin desordenar los botones ni la distribución.'],
    slow_mo: ['🐢 LENTO', 'Cámara Lenta (0.35x)', 'Hace más lenta la animación para observar con calma la fase de liberación de presión y la salida de CO₂.'],
    pause: ['PAUSA', 'Congelar Animación', 'Detiene o reanuda el movimiento de las curvas y pulmones para explicar en clase con tranquilidad.'],
    theme: ['TEMA', 'Modo Día / Noche', 'Alterna entre tema claro y modo oscuro sin perder tu estilo visual ni tus controles elegidos.'],
    lab_pro: ['LAB PRO', 'Simulador APRV / TCAV™ Completo', 'Abre el simulador avanzado con gasometría, PIA, Ptp, POCUS del ventrículo derecho y botón Drop & Stretch.'],
    lung_type: ['SDRA', 'Síndrome de Distrés Respiratorio Agudo', 'El edema inactiva el surfactante, vuelve el pulmón rígido (Csr baja, τ corta) y hace que las bases colapsen en cada espiración clásica.'],
    phigh: ['P ALTA (PHigh)', 'Presión Alta Sostenida', '¿Con cuánta presión mantengo expandido el pulmón? Favorece el reclutamiento y la oxigenación. Si es excesiva, sobredistiende y baja la presión arterial.'],
    thigh: ['T ALTA (THigh)', 'Tiempo en Presión Alta', '¿Durante cuánto tiempo mantengo expandido el pulmón? Habitualmente 4–6 s (~90% del ciclo). Alargarlo sube O₂ pero da menos liberaciones (sube CO₂).'],
    plow: ['P BAJA (PLow)', 'Presión Baja de Liberación', '¿Hacia qué presión libero el sistema? En TCAV suele ir en 0 cmH₂O para que el aire salga rápido; el alvéolo NO llega a 0 porque T baja corta antes.'],
    tlow: ['T BAJA (TLow)', 'Duración de la Liberación', '¿Cuánto tiempo permito que salga el aire? Es la perilla clave: muy larga colapsa el pulmón (<50% PEF); muy corta retiene CO₂ (>75% PEF).'],
    release_phase: ['LIBERACIÓN', 'Fase de Liberación de Presión', 'Caída breve de presión (P alta → P baja durante T baja, ~0.4–0.6 s). Permite que salga gas rico en CO₂ y luego sube de inmediato antes de que el alvéolo colapse.'],
    conv_vs_aprv: ['MODELO MENTAL', 'Convencional vs. APRV', 'En VM clásica el pulmón pasa casi todo el tiempo abajo (PEEP) y sube brevemente. En APRV vive arriba (P alta) y solo baja un instante para botar CO₂.'],
    cycle_example: ['EJEMPLO', 'Ciclo Docente 28 / 0 / 5.0 / 0.5', 'Carga los valores exactos de tu guía fisiológica: T ciclo = 5.5 s, 10.9 liberaciones/min, 90.9% en P alta y P media teórica 25.45 cmH₂O.'],
    spont: ['ESPONTÁNEA', 'Respiración Espontánea en P alta', 'La válvula activa permite que el paciente respire suavemente encima de P alta, ayudando a ventilar bases y mejorar el retorno venoso.'],
    paw_curve: ['CURVA Paw', 'Presión de Vía Aérea vs. Tiempo', 'Muestra la meseta azul larga (P alta × T alta = oxigenación) y las caídas amarillas breves (liberaciones = salida de CO₂).'],
    cycle_calc: ['CÁLCULO CICLO', 'Fórmulas en Tiempo Real', 'Calcula automáticamente duración del ciclo, liberaciones por minuto, porcentaje en P alta y presión media teórica según tus 4 perillas.'],
    t_ciclo: ['T ciclo', 'Duración Total del Ciclo (s)', 'T ciclo = T alta + T baja. Ejemplo: 5.0 s + 0.5 s = 5.5 segundos por ciclo.'],
    fr_rel: ['FR lib', 'Liberaciones por Minuto', 'FR = 60 / T ciclo. Cuantas más liberaciones por minuto (acortando T alta), más CO₂ se elimina.'],
    pct_thigh: ['% P ALTA', 'Porcentaje del Ciclo Expandido', '(T alta / T ciclo) × 100. En APRV suele ser 85–92% del tiempo arriba manteniendo alvéolos abiertos.'],
    p_media: ['P media', 'Presión Media Teórica (cmH₂O)', '[(P alta × T alta) + (P baja × T baja)] / T ciclo. Correlaciona directamente con reclutamiento y oxigenación.'],
    pef: ['PEF', 'Pico de Flujo Espiratorio (L/min)', 'Velocidad máxima a la que sale el aire en el primer instante de la liberación (ej. −60 L/min).'],
    tcav_75: ['CORTE 75% PEF', 'Regla TCAV (Time-Controlled Adaptive Ventilation)', 'Interrumpir T baja cuando el flujo cae al 75% del pico (ej. de −60 a −45 L/min). Deja aire protector adentro (Auto-PEEP) para evitar colapso.'],
    tau: ['τ (TAU)', 'Constante de Tiempo Espiratoria', 'τ = Distensibilidad × Resistencia. Mide qué tan rápido se vacía el pulmón: SDRA rígido vacía rápido (τ corto); EPOC obstruido vacía lentísimo (τ largo).'],
    flow_curve: ['CURVA FLUJO', 'Flujo Espiratorio en L/min', 'Muestra la salida real de aire hacia abajo (valores negativos). La línea punteada muestra el colapso que ocurriría si no cortaras T baja.'],
    auto_peep: ['AUTO-PEEP', 'Presión Residual Protectora (PEEPi)', 'Aire que queda intencionalmente dentro del alvéolo al cerrar T baja antes de llegar a 0 L/min. Por eso, con P baja = 0, el alvéolo sigue abierto.'],
    psili: ['P-SILI', 'Patient Self-Inflicted Lung Injury', 'Lesión pulmonar causada por el propio esfuerzo violento del paciente: P alta (+28) + tirón pleural (−18) = presión transpulmonar real de 46 cmH₂O.'],
    pmus: ['Pmus', 'Fuerza Muscular del Diafragma', 'Presión negativa que genera el paciente al inspirar. Suave (4–6) es buena; violenta (>14) suma estiramiento oculto peligroso.'],
    copd_trap: ['EPOC / ASMA', 'Atrapamiento Aéreo Dinámico', 'Los bronquios estrechos impiden vaciar el aire en 0.5 s: el pulmón se sobredistiende ciclo tras ciclo. Contraindicación clásica de APRV.'],
    heart_squeeze: ['CORAZÓN / MAP', 'Interacción Cardiopulmonar', 'Una P alta sostenida muy elevada comprime la vena cava y el ventrículo derecho, bajando el retorno venoso y la presión arterial (MAP).'],
    anatomy_dangers: ['ANATOMÍA', 'Vista Anatómica en Vivo', 'Ilustra directamente lo que ocurre en el pulmón, bronquios, diafragma y corazón según el peligro elegido.'],
    problem_matrix: ['QUÉ MOVER', 'Matriz Problema → Variables', 'Guía rápida de cabecera: elige el problema clínico y mira qué variables evaluar y qué trampa evitar.'],
    live_feed: ['EN VIVO', 'Explicador de tu Último Cambio', 'Cada vez que mueves un control o botón, traduce inmediatamente el cambio a lo que verás en pantalla y lo que ocurre en el pulmón.'],
    spo2: ['SpO₂', 'Saturación Arterial de Oxígeno (%)', 'Refleja la oxigenación arterial. Mejora cuando el pulmón permanece abierto (P media adecuada) sin colapso basal.'],
    paco2: ['PaCO₂', 'Presión Arterial de CO₂ (mmHg)', 'Refleja la ventilación alveolar (normal 35–45 mmHg). Depende de liberaciones por minuto, volumen liberado y respiración espontánea.'],
    safety: ['SEGURIDAD', 'Presión Arterial (MAP) y Estrés Pulmonar', 'Resume si el ajuste actual protege al corazón (MAP ≥ 65 mmHg) y evita estiramiento lesivo del pulmón (Ptp ≤ 25–30 cmH₂O).']
  };

  function getColors() {
    const cs = getComputedStyle(document.documentElement);
    const g = k => cs.getPropertyValue(k).trim();
    return {
      bg: g('--canvas-bg') || g('--content'), card: g('--card'), border: g('--border'), fg: g('--foreground'), muted: g('--muted-foreground'),
      c1: g('--chart-1'), c2: g('--chart-2'), c3: g('--chart-3'), c4: g('--chart-4'), c5: g('--chart-5'),
      primary: g('--primary'), success: g('--success'), warning: g('--warning'), error: g('--error')
    };
  }

  function fontScale() {
    if (document.documentElement.classList.contains('fs-xl')) return 1.16;
    if (document.documentElement.classList.contains('fs-lg')) return 1.09;
    return 1.0;
  }

  function flashCard(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('mon-flash', 'flash');
    void el.offsetWidth;
    el.classList.add('mon-flash');
  }

  function reportChange(badge, html) {
    const fb = document.getElementById('feed-badge');
    const body = document.getElementById('feed-body');
    fb.textContent = badge;
    fb.style.color = 'var(--primary)';
    body.innerHTML = html;
    flashCard('change-feed');
  }

  function setBar(barId, valId, pct, txt, colorVar) {
    const b = document.getElementById(barId), v = document.getElementById(valId);
    b.style.width = `${Math.max(5, Math.min(100, pct))}%`;
    b.style.background = `var(${colorVar})`;
    v.textContent = txt;
    v.style.color = colorVar === '--error' ? 'var(--error)' : (colorVar === '--warning' ? 'var(--warning)' : 'var(--foreground)');
  }

  function setVerdict(statusTxt, statusCol, title, body) {
    const dot = document.getElementById('fx-status-dot');
    dot.textContent = `● ${statusTxt}`; dot.style.color = `var(${statusCol})`;
    const ft = document.getElementById('fx-title');
    ft.textContent = title; ft.style.color = `var(${statusCol})`;
    document.getElementById('fx-body').textContent = body;
    document.getElementById('fx-card').style.borderColor = `var(${statusCol})`;
  }

  function sizeCanvas(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(260, Math.round(rect.width || 600));
    const h = Math.max(110, Math.round(rect.height || 260));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function setLevel(n) {
    st.lvl = n;
    const meta = LVL_META[n];
    document.getElementById('ctrl-kicker').textContent = meta.kicker;
    document.getElementById('ctrl-title').textContent = meta.title;
    document.getElementById('ctrl-sub').textContent = meta.sub;
    document.getElementById('stage-title').textContent = meta.stage;
    document.getElementById('fx-tip').textContent = meta.tip;
    document.getElementById('step-counter').textContent = `Paso ${n} / 5`;
    document.getElementById('btn-prev').disabled = (n === 1);
    document.getElementById('btn-next').textContent = n === 5 ? 'Volver al 1 ↺' : 'Siguiente →';

    for (let i = 1; i <= 5; i++) {
      document.getElementById(`ctrl-l${i}`).classList.toggle('hidden', i !== n);
      document.getElementById(`stage-l${i}`).classList.toggle('hidden', i !== n);
    }
    document.querySelectorAll('.lvl-tab').forEach(b => b.dataset.active = (Number(b.dataset.lvl) === n) ? 'true' : 'false');

    const intros = {
      1: 'Estás viendo el <strong>① Pulmón Sano</strong> (base normal). Toca ahora <strong>② SDRA</strong> y luego <strong>③ SDRA en APRV</strong> para ver qué se rompe y por qué nació este modo.',
      2: 'Empieza mirando ambos modos en <strong>1° Pulmón Sano</strong>. Luego toca <strong>2° SDRA</strong> y pulsa <strong>⚡ Ver Fase de Liberación ahora</strong>.',
      3: 'Mueve cualquiera de las <strong>4 perillas</strong> y observa en paralelo la curva de presión y la <strong>calculadora del ciclo</strong>.',
      4: 'Compara <strong>Pulmón sano → SDRA rígido → EPOC</strong> y pulsa <strong>🎯 Auto-ajustar al 75%</strong> para ver la malla alveolar abrirse o colapsar.',
      5: 'Elige uno de los <strong>3 peligros anatómicos</strong> o toca un problema abajo para saber exactamente qué variable mover en UCI.'
    };
    reportChange(`Paso ${n}`, intros[n]);
    renderActive();
  }

  // =========================================================================
  // ORIGINAL ARTISTIC ANATOMICAL ENGINE (SCULPTED LUNGS + HEXAGONAL MESH +
  // CARTILAGINOUS BRONCHIAL TREE + CAPILLARY RBCs + DIAPHRAGM + BEATING HEART)
  // =========================================================================
  function traceAnatomicalLung(ctx, cx, cy, side, rx, ry, cardiacNotch) {
    // side = -1 (anatomical right lung, left on screen), +1 (anatomical left lung, right on screen)
    const s = side;
    ctx.beginPath();
    ctx.moveTo(cx + s * rx * 0.14, cy - ry * 0.96);
    // Rounded apex sweeping out to lateral costal curve
    ctx.bezierCurveTo(
      cx + s * rx * 0.72, cy - ry * 0.94,
      cx + s * rx * 1.12, cy - ry * 0.25,
      cx + s * rx * 1.04, cy + ry * 0.62
    );
    // Costophrenic angle to concave diaphragmatic base
    ctx.bezierCurveTo(
      cx + s * rx * 0.98, cy + ry * 0.94,
      cx + s * rx * 0.56, cy + ry * 0.86,
      cx + s * rx * 0.12, cy + ry * 0.78
    );
    // Medial mediastinal border (with cardiac notch on screen-right lung!)
    if (cardiacNotch && s > 0) {
      ctx.bezierCurveTo(
        cx + s * rx * 0.34, cy + ry * 0.54,
        cx + s * rx * 0.30, cy + ry * 0.12,
        cx + s * rx * 0.06, cy - ry * 0.18
      );
      ctx.bezierCurveTo(
        cx - s * rx * 0.02, cy - ry * 0.55,
        cx + s * rx * 0.02, cy - ry * 0.88,
        cx + s * rx * 0.14, cy - ry * 0.96
      );
    } else {
      ctx.bezierCurveTo(
        cx + s * rx * 0.02, cy + ry * 0.36,
        cx + s * rx * 0.02, cy - ry * 0.45,
        cx + s * rx * 0.14, cy - ry * 0.96
      );
    }
    ctx.closePath();
  }

  function drawHexPolygon(ctx, x, y, rX, rY, pinch) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const ang = (Math.PI / 3) * i - Math.PI / 6;
      // When pinched/collapsed, top & bottom vertices fold inward creating crumpled alveoli!
      const pMul = (i === 1 || i === 4) ? (1 - pinch * 0.42) : 1;
      const vx = x + Math.cos(ang) * rX * pMul;
      const vy = y + Math.sin(ang) * rY * (1 - pinch * 0.48);
      i === 0 ? ctx.moveTo(vx, vy) : ctx.lineTo(vx, vy);
    }
    ctx.closePath();
  }

  function drawHexMeshInsideLung(ctx, cx, cy, side, rx, ry, opts) {
    const tc = getColors();
    const {
      basalCollapse = 0, // 0..1: basal hexagons crumple & turn crimson-dark
      stress = 0,        // 0..1: bright tensile stress on septa (P-SILI / overdist)
      trapMist = 0,      // 0..1: golden CO2 mist inside emphysematous hexagons
      hexR = 9.5,
      t = 0
    } = opts;

    ctx.save();
    traceAnatomicalLung(ctx, cx, cy, side, rx, ry, true);

    // Subtle anatomical parenchyma gradient backdrop
    const grad = ctx.createRadialGradient(cx + side * rx * 0.45, cy - ry * 0.2, rx * 0.1, cx + side * rx * 0.45, cy + ry * 0.15, ry * 1.25);
    if (basalCollapse > 0.45) {
      grad.addColorStop(0, 'rgba(56, 163, 232, 0.18)');
      grad.addColorStop(0.65, 'rgba(46, 194, 134, 0.10)');
      grad.addColorStop(1, 'rgba(235, 94, 94, 0.34)');
    } else if (stress > 0.45) {
      grad.addColorStop(0, 'rgba(235, 94, 94, 0.28)');
      grad.addColorStop(1, 'rgba(232, 164, 58, 0.16)');
    } else if (trapMist > 0.35) {
      grad.addColorStop(0, 'rgba(232, 164, 58, 0.26)');
      grad.addColorStop(1, 'rgba(235, 94, 94, 0.22)');
    } else {
      grad.addColorStop(0, 'rgba(56, 163, 232, 0.22)');
      grad.addColorStop(1, 'rgba(46, 194, 134, 0.14)');
    }
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.clip();

    // Acuarela Botánica organic bronchioles & translucent alveolar blossoms
    if (window.VM_THEME && window.VM_THEME.drawWatercolorClusters) {
      window.VM_THEME.drawWatercolorClusters(ctx, cx, cy, side, rx, ry, basalCollapse, stress);
    }

    // Subtle Mead alveolar network veil behind watercolor blossoms
    const dx = hexR * Math.sqrt(3);
    const dy = hexR * 1.5;
    const minX = cx + (side < 0 ? -rx * 1.15 : 0);
    const maxX = cx + (side < 0 ? 0 : rx * 1.15);
    const minY = cy - ry * 1.0;
    const maxY = cy + ry * 0.95;

    let row = 0;
    for (let y = minY; y <= maxY; y += dy, row++) {
      const yNorm = Math.max(0, Math.min(1, (y - minY) / (maxY - minY))); // 0=apex, 1=dorsal base
      const localCollapse = yNorm > 0.56 ? basalCollapse * ((yNorm - 0.56) / 0.44) : 0;
      const xOff = (row % 2) * (dx * 0.5);
      for (let x = minX - dx; x <= maxX + dx; x += dx) {
        const pulse = 1 + Math.sin(t * 2.4 + x * 0.05 + y * 0.05) * 0.03;
        const rScale = (1 + trapMist * 0.22 + stress * 0.14) * pulse;
        const rX = hexR * 0.90 * rScale;
        const rY = hexR * 0.90 * rScale;
        drawHexPolygon(ctx, x + xOff, y, rX, rY, localCollapse);

        if (localCollapse > 0.32) {
          ctx.fillStyle = `rgba(235, 94, 94, ${(0.22 + localCollapse * 0.42).toFixed(2)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(255, 118, 118, ${(0.55 + localCollapse * 0.4).toFixed(2)})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        } else if (stress > 0.45) {
          ctx.fillStyle = `rgba(235, 94, 94, ${(0.08 + stress * 0.18).toFixed(2)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(255, 130, 100, ${(0.45 + stress * 0.45).toFixed(2)})`;
          ctx.lineWidth = 1.2 + stress * 0.7;
          ctx.stroke();
        } else if (trapMist > 0.35) {
          ctx.fillStyle = `rgba(232, 164, 58, ${(0.12 + trapMist * 0.18).toFixed(2)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(232, 164, 58, 0.52)`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(46, 194, 134, ${(0.07 + (1 - yNorm) * 0.08).toFixed(2)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(78, 198, 224, ${(0.34 + (1 - yNorm) * 0.22).toFixed(2)})`;
          ctx.lineWidth = 0.95;
          ctx.stroke();
        }
      }
    }

    // Subtle interlobar oblique fissure line for realism
    ctx.beginPath();
    ctx.moveTo(cx + side * rx * 0.96, cy - ry * 0.28);
    ctx.quadraticCurveTo(cx + side * rx * 0.48, cy + ry * 0.06, cx + side * rx * 0.14, cy + ry * 0.46);
    ctx.strokeStyle = tc.fg; ctx.globalAlpha = 0.20; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.globalAlpha = 1;

    // Animated capillary micro-RBC dots along basal zone (red when aerated, violet-blue when collapsed/shunt!)
    for (let i = 0; i < 6; i++) {
      const u = ((t * 0.35 + i / 6) % 1);
      const bx = cx + side * (rx * (0.18 + u * 0.72));
      const by = cy + ry * (0.58 + Math.sin(u * Math.PI * 2 + i) * 0.12);
      ctx.beginPath(); ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = basalCollapse > 0.42 ? '#7c6bf0' : '#ff6b6b';
      ctx.fill();
    }

    ctx.restore();

    // Outer pleural luminous border
    traceAnatomicalLung(ctx, cx, cy, side, rx, ry, true);
    ctx.strokeStyle = basalCollapse > 0.55 ? tc.error : (stress > 0.5 ? tc.error : (trapMist > 0.45 ? tc.warning : tc.primary));
    ctx.lineWidth = 2.0;
    ctx.stroke();
  }

  function drawAnatomicalAirway(ctx, cx, topY, carinaY, rx, opts) {
    const tc = getColors();
    const {
      flowDir = 1,       // +1 = O2 entering, -1 = CO2 exiting rapidly (Release!), 0 = static
      obstruction = 0,   // 0..1: narrowed inflamed mucosa (COPD)
      valveState = null, // null | 'high' | 'release'
      t = 0
    } = opts;

    const trW = Math.max(9, rx * 0.22);
    // Trachea outer wall
    ctx.save();
    ctx.fillStyle = tc.card; ctx.globalAlpha = 0.85;
    ctx.fillRect(cx - trW / 2, topY, trW, carinaY - topY);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = tc.fg; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - trW / 2, topY); ctx.lineTo(cx - trW / 2, carinaY);
    ctx.moveTo(cx + trW / 2, topY); ctx.lineTo(cx + trW / 2, carinaY);
    ctx.stroke();

    // C-shaped hyaline tracheal cartilage rings
    ctx.strokeStyle = tc.primary; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.4;
    for (let y = topY + 6; y < carinaY - 3; y += 6.5) {
      ctx.beginPath(); ctx.moveTo(cx - trW / 2 + 1.5, y); ctx.lineTo(cx + trW / 2 - 1.5, y); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Bifurcating primary & segmental bronchial tree into both lobes
    [-1, 1].forEach(side => {
      const b1x = cx + side * rx * 0.42, b1y = carinaY + rx * 0.24;
      const b2x = cx + side * rx * 0.72, b2y = carinaY + rx * 0.52;
      const b3x = cx + side * rx * 0.66, b3y = carinaY - rx * 0.04;
      const b4x = cx + side * rx * 0.54, b4y = carinaY + rx * 0.82;
      ctx.strokeStyle = obstruction > 0.35 ? tc.error : tc.primary;
      ctx.globalAlpha = obstruction > 0.35 ? 0.75 : 0.45;
      ctx.lineCap = 'round';
      ctx.lineWidth = Math.max(2.5, trW * 0.55);
      ctx.beginPath(); ctx.moveTo(cx, carinaY - 2); ctx.quadraticCurveTo(cx + side * rx * 0.22, carinaY + rx * 0.06, b1x, b1y); ctx.stroke();
      ctx.lineWidth = Math.max(1.6, trW * 0.30);
      ctx.beginPath();
      ctx.moveTo(b1x, b1y); ctx.lineTo(b2x, b2y);
      ctx.moveTo(b1x, b1y); ctx.lineTo(b3x, b3y);
      ctx.moveTo(b1x, b1y); ctx.lineTo(b4x, b4y);
      ctx.stroke();
      ctx.globalAlpha = 1;
    });

    // Inflamed narrowed bronchial walls if COPD obstruction > 0
    if (obstruction > 0.1) {
      const pinchW = (trW * 0.42) * obstruction;
      ctx.fillStyle = tc.error; ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.ellipse(cx - trW / 2 + pinchW * 0.4, (topY + carinaY) * 0.52, pinchW, (carinaY - topY) * 0.34, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + trW / 2 - pinchW * 0.4, (topY + carinaY) * 0.52, pinchW, (carinaY - topY) * 0.34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Animated Airflow Particles (Cyan O2 down, Golden CO2 rushing UP on Release!)
    if (flowDir !== 0) {
      const pCol = flowDir < 0 ? tc.warning : tc.primary;
      const speed = flowDir < 0 ? 2.4 : 1.0;
      for (let i = 0; i < 4; i++) {
        let u = ((t * speed + i * 0.25) % 1);
        if (flowDir < 0) u = 1 - u;
        const py = topY + 2 + u * (carinaY - topY + 10);
        const px = cx + Math.sin(u * 6 + i) * (trW * 0.14);
        ctx.beginPath(); ctx.arc(px, py, flowDir < 0 ? 3.2 : 2.3, 0, Math.PI * 2);
        ctx.fillStyle = pCol; ctx.fill();
      }
    }

    // Active APRV Valve Collar badge at top of trachea
    if (valveState) {
      const isRel = valveState === 'release';
      const vCol = isRel ? tc.warning : tc.success;
      const bw = 136, bh = 18;
      ctx.fillStyle = vCol; ctx.globalAlpha = 0.22;
      ctx.fillRect(cx - bw / 2, 3, bw, bh);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = vCol; ctx.lineWidth = 1.4;
      ctx.strokeRect(cx - bw / 2, 3, bw, bh);
      ctx.fillStyle = isRel ? tc.warning : tc.fg;
      ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(isRel ? '⚡ LIBERACIÓN · SALE CO₂ ↑' : '● P ALTA · MALLA ABIERTA', cx, 12.5);
    }
    ctx.restore();
  }

  function drawMuscularDiaphragm(ctx, cx, baseY, spanW, contraction, violent) {
    const tc = getColors();
    const lift = 18 - contraction * 18;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - spanW, baseY + 12);
    ctx.quadraticCurveTo(cx - spanW * 0.45, baseY - lift, cx, baseY - lift * 0.45);
    ctx.quadraticCurveTo(cx + spanW * 0.45, baseY - lift, cx + spanW, baseY + 12);
    ctx.strokeStyle = violent ? tc.error : tc.muted;
    ctx.lineWidth = violent ? 4.5 : 3.0;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Subtle muscle shadow band beneath the dome
    ctx.lineTo(cx + spanW, baseY + 19);
    ctx.quadraticCurveTo(cx, baseY - lift * 0.15 + 10, cx - spanW, baseY + 19);
    ctx.closePath();
    ctx.fillStyle = violent ? tc.error : tc.muted;
    ctx.globalAlpha = violent ? 0.24 : 0.14;
    ctx.fill();
    ctx.restore();
  }

  function drawAnatomicalHeart(ctx, cx, cy, scale, squeeze, beat, mapVal) {
    const tc = getColors();
    const danger = mapVal < 65;
    const hCol = danger ? tc.error : (mapVal < 72 ? tc.warning : '#e05870');
    const sx = scale * (1 - squeeze * 0.30) * beat;
    const sy = scale * (1 + squeeze * 0.06) * beat;

    ctx.save();
    // Superior & Inferior Vena Cava (narrows visibly when lung pressure compresses it!)
    const vcW = Math.max(5, 16 * scale * (1 - squeeze * 0.65));
    ctx.fillStyle = '#4b7bec'; ctx.globalAlpha = 0.72;
    ctx.fillRect(cx - 12 * sx - vcW * 0.5, cy - 58 * scale, vcW, 42 * scale); // SVC
    ctx.fillRect(cx - 10 * sx - vcW * 0.5, cy + 22 * sy, vcW, 52 * scale);    // IVC
    ctx.globalAlpha = 1;

    // Flowing venous droplets climbing IVC into Right Atrium (slower when compressed!)
    const vSpeed = Math.max(0.25, 1.3 - squeeze * 1.0);
    for (let i = 0; i < 4; i++) {
      const u = ((st.t * vSpeed + i * 0.25) % 1);
      const dy = cy + 70 * scale - u * 48 * scale;
      ctx.beginPath(); ctx.arc(cx - 10 * sx, dy, Math.max(1.8, vcW * 0.26), 0, Math.PI * 2);
      ctx.fillStyle = '#8ec5ff'; ctx.fill();
    }

    // Aortic Arch curving out the top
    ctx.beginPath();
    ctx.moveTo(cx + 2 * sx, cy - 18 * sy);
    ctx.bezierCurveTo(cx - 4 * sx, cy - 52 * scale, cx + 26 * sx, cy - 52 * scale, cx + 22 * sx, cy - 22 * sy);
    ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 6 * scale; ctx.lineCap = 'round'; ctx.stroke();

    // Sculpted Heart Silhouette (RA + RV + LV oblique apex)
    ctx.beginPath();
    ctx.moveTo(cx, cy - 26 * sy);
    ctx.bezierCurveTo(cx - 32 * sx, cy - 24 * sy, cx - 34 * sx, cy + 16 * sy, cx + 6 * sx, cy + 38 * sy);
    ctx.bezierCurveTo(cx + 36 * sx, cy + 20 * sy, cx + 34 * sx, cy - 22 * sy, cx, cy - 26 * sy);
    ctx.closePath();
    const hg = ctx.createRadialGradient(cx - 6 * sx, cy - 6 * sy, 4, cx, cy + 4, 42 * scale);
    hg.addColorStop(0, '#ff8599');
    hg.addColorStop(0.65, hCol);
    hg.addColorStop(1, '#7a1c2e');
    ctx.fillStyle = hg; ctx.globalAlpha = 0.88; ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = danger ? tc.error : '#ffb3c0'; ctx.lineWidth = 2; ctx.stroke();

    // Interventricular sulcus highlight (shows RV on screen-left, LV on screen-right)
    ctx.beginPath();
    ctx.moveTo(cx - 2 * sx, cy - 12 * sy);
    ctx.quadraticCurveTo(cx + 4 * sx, cy + 8 * sy, cx + 6 * sx, cy + 32 * sy);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.4; ctx.stroke();

    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(`MAP ${mapVal}`, cx, cy + 6 * sy);
    ctx.restore();
  }

  function drawAlveolarAcinusMesh(ctx, w, h, endPct, ipeep, t) {
    const tc = getColors();
    ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5, cy = h * 0.58;
    const isCollapsed = endPct < 50;
    const isOverFull = endPct > 78;
    const col = isCollapsed ? tc.error : (isOverFull ? tc.warning : tc.success);
    const collapseAmt = isCollapsed ? Math.min(1, (50 - endPct) / 36) : 0;

    // Terminal Respiratory Bronchiole feeding the acinus from top
    ctx.save();
    ctx.strokeStyle = tc.fg; ctx.globalAlpha = 0.5; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 9, 4); ctx.lineTo(cx - 9, 26);
    ctx.moveTo(cx + 9, 4); ctx.lineTo(cx + 9, 26);
    ctx.stroke();
    // Valve gate closing across bronchiole
    ctx.fillStyle = col; ctx.globalAlpha = 0.85;
    ctx.fillRect(cx - 17, 11, 34, 5);
    ctx.globalAlpha = 1;

    // 19-cell Concentric Hexagonal Alveolar Mesh (Malla de Mead)
    const baseR = 16.5 * (0.72 + (endPct / 100) * 0.36);
    const dx = baseR * Math.sqrt(3);
    const dy = baseR * 1.5;
    const coords = [
      [0, 0],
      [-1, 0], [1, 0], [-0.5, -1], [0.5, -1], [-0.5, 1], [0.5, 1],
      [-2, 0], [2, 0], [-1.5, -1], [1.5, -1], [-1.5, 1], [1.5, 1],
      [-1, -2], [0, -2], [1, -2], [-1, 2], [0, 2], [1, 2]
    ];

    coords.forEach(([gx, gy], idx) => {
      const px = cx + gx * dx * (1 - collapseAmt * 0.20);
      const py = cy + gy * dy * (1 - collapseAmt * 0.34);
      if (py < 24 || py > h - 10) return;
      const breath = 1 + Math.sin(t * 2.5 + idx) * 0.025;
      const cellPinch = collapseAmt * (0.55 + (gy > 0 ? 0.35 : 0.1));
      drawHexPolygon(ctx, px, py, baseR * 0.94 * breath, baseR * 0.94 * breath, cellPinch);

      ctx.fillStyle = col;
      ctx.globalAlpha = isCollapsed ? 0.28 : (isOverFull ? 0.24 : 0.16);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = col;
      ctx.lineWidth = isCollapsed ? 1.8 : 1.5;
      ctx.stroke();

      // Inner surfactant sheen (open) or swirling CO2 dot (overfull)
      if (isOverFull) {
        ctx.beginPath();
        ctx.arc(px + Math.cos(t * 2 + idx) * 3, py + Math.sin(t * 2 + idx) * 3, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = tc.warning; ctx.fill();
      } else if (!isCollapsed) {
        ctx.beginPath();
        ctx.arc(px - baseR * 0.22, py - baseR * 0.22, 2.0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fill();
      }
    });

    // Curving Perialveolar Capillary Vessel weaving around the honeycomb + moving RBCs!
    ctx.beginPath();
    ctx.moveTo(10, cy + 28);
    ctx.bezierCurveTo(w * 0.28, cy + 54, w * 0.72, cy + 54, w - 10, cy + 22);
    ctx.strokeStyle = isCollapsed ? 'rgba(124, 107, 240, 0.55)' : 'rgba(255, 107, 107, 0.55)';
    ctx.lineWidth = 4.5; ctx.stroke();

    for (let i = 0; i < 8; i++) {
      const u = ((t * 0.28 + i / 8) % 1);
      const x = 10 + u * (w - 20);
      const y = cy + 26 + Math.sin(u * Math.PI) * 22;
      ctx.beginPath(); ctx.arc(x, y, 2.8, 0, Math.PI * 2);
      // Blue venous blood entering left -> turns crimson red across open mesh, stays purple-blue if collapsed (shunt)!
      ctx.fillStyle = (u < 0.28 || isCollapsed) ? '#7c6bf0' : '#ff5e6c';
      ctx.fill();
    }

    // Crisp bottom micro-badge
    ctx.fillStyle = tc.muted; ctx.font = 'bold 10px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText(`Auto-PEEP ${ipeep.toFixed(1)} cmH₂O`, 8, h - 7);
    ctx.textAlign = 'right';
    ctx.fillStyle = isCollapsed ? '#9b87f5' : '#ff6b6b';
    ctx.fillText(isCollapsed ? 'Capilar: Shunt (sin O₂)' : 'Capilar: O₂ normal', w - 8, h - 7);
    ctx.restore();
  }

  // =========================================================================
  // STEP 1: HEALTHY LUNG FIRST -> SDRA -> APRV + 4 FOUNDATIONAL PILLARS
  // =========================================================================
  function updateTopicCard(k) {
    st.l1Topic = k;
    const tp = TOPICS_L1[k];
    if (!tp) return;
    document.getElementById('l1-topic-title').textContent = tp.title;
    document.getElementById('l1-topic-tag').textContent = tp.tag;
    document.getElementById('l1-topic-body').innerHTML = tp.body;
    document.getElementById('l1-topic-foot').textContent = tp.foot;
    document.querySelectorAll('.l1-topic').forEach(b => b.dataset.active = (b.dataset.topic === k) ? 'true' : 'false');
    flashCard('l1-topic-card');
  }

  function renderLevel1() {
    const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-l1-base'));
    const tc = getColors(), fs = fontScale();
    ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5, cy = h * 0.56;
    const mode = st.l1State;

    const bTitle = document.getElementById('l1-base-title');
    const bBadge = document.getElementById('l1-base-badge');
    const mCsr = document.getElementById('l1-m-csr');
    const mTau = document.getElementById('l1-m-tau');
    const mSurf = document.getElementById('l1-m-surf');
    const mShunt = document.getElementById('l1-m-shunt');

    if (mode === 'sano') {
      const tn = st.t % 4.0;
      const insp = tn < 1.3;
      const frac = insp ? Math.sin((tn / 1.3) * Math.PI * 0.5) : Math.exp(-(tn - 1.3) / 0.72);
      const sc = 0.88 + frac * 0.14;
      const rx = Math.min(w * 0.25, 96) * sc, ry = Math.min(h * 0.32, 74) * sc;

      drawMuscularDiaphragm(ctx, cx, cy + ry * 0.86, rx * 1.25, insp ? 0.18 + frac * 0.45 : 0.12, false);
      drawHexMeshInsideLung(ctx, cx - 8, cy, -1, rx, ry, { basalCollapse: 0, hexR: 9.2, t: st.t });
      drawHexMeshInsideLung(ctx, cx + 8, cy, 1, rx, ry, { basalCollapse: 0, hexR: 9.2, t: st.t });
      drawAnatomicalAirway(ctx, cx, 18, cy - ry * 0.36, rx, { flowDir: insp ? 1 : -1, t: st.t });

      ctx.fillStyle = tc.success; ctx.font = `bold ${Math.round(11 * fs)}px sans-serif`; ctx.textAlign = 'center';
      ctx.fillText('Surfactante intacto · Alvéolos abiertos al inspirar y al espirar (sin colapso)', cx, h - 10);

      bTitle.textContent = '① Pulmón Sano · Surfactante intacto y malla estable';
      bTitle.style.color = 'var(--success)';
      bBadge.textContent = insp ? 'INSPIRACIÓN SUAVE' : 'ESPIRACIÓN ESTABLE';
      bBadge.style.color = 'var(--success)';
      mCsr.textContent = '75 mL/cmH₂O'; mCsr.style.color = 'var(--success)';
      mTau.textContent = '0.48 s (normal)'; mTau.style.color = 'var(--primary)';
      mSurf.textContent = 'Intacto ✓'; mSurf.style.color = 'var(--success)';
      mShunt.textContent = '2% (normal)'; mShunt.style.color = 'var(--success)';

      document.getElementById('stage-pill').textContent = '① Pulmón Sano · Base Normal';
      setBar('fx-o2-bar', 'fx-o2-val', 99, '99% SpO₂', '--chart-1');
      setBar('fx-co2-bar', 'fx-co2-val', 78, '38 mmHg', '--chart-2');
      setBar('fx-pef-bar', 'fx-pef-val', 95, 'Estable 100%', '--success');
      setBar('fx-safe-bar', 'fx-safe-val', 88, 'MAP 84 mmHg', '--success');
      setVerdict('Pulmón Sano', '--success', 'Referencia fisiológica (NO necesita APRV)', 'En el pulmón sano el surfactante reduce la tensión superficial (P = 2T/r): los alvéolos quedan abiertos solos al espirar. Toca ② SDRA para ver qué se rompe.');

    } else if (mode === 'sdra') {
      const tn = st.t % 4.0;
      const insp = tn < 1.0;
      const frac = insp ? Math.sin((tn / 1.0) * Math.PI * 0.5) : Math.exp(-(tn - 1.0) / 0.35);
      const collapse = Math.max(0.18, Math.min(1, (0.62 - frac) / 0.58));
      const sc = 0.78 + frac * 0.20;
      const rx = Math.min(w * 0.25, 96) * sc, ry = Math.min(h * 0.32, 74) * sc;

      drawMuscularDiaphragm(ctx, cx, cy + ry * 0.86, rx * 1.25, insp ? 0.55 * frac : 0.08, false);
      drawHexMeshInsideLung(ctx, cx - 8, cy, -1, rx, ry, { basalCollapse: collapse, hexR: 9.2, t: st.t });
      drawHexMeshInsideLung(ctx, cx + 8, cy, 1, rx, ry, { basalCollapse: collapse, hexR: 9.2, t: st.t });
      drawAnatomicalAirway(ctx, cx, 18, cy - ry * 0.36, rx, { flowDir: insp ? 1 : -1, t: st.t });

      ctx.fillStyle = tc.error; ctx.font = `bold ${Math.round(11 * fs)}px sans-serif`; ctx.textAlign = 'center';
      ctx.fillText(collapse > 0.45 ? '⛔ Sin surfactante: bases colapsan en 0.4 s (Atelectrauma + Shunt)' : '⚠ Reapertura brusca cíclica en inspiración corta (1 s)', cx, h - 10);

      bTitle.textContent = '② Pulmón con SDRA (VM Clásica) · Colapso espiratorio rápido';
      bTitle.style.color = 'var(--error)';
      bBadge.textContent = insp ? 'REAPERTURA BRUSCA' : 'COLAPSO BASAL ⛔';
      bBadge.style.color = 'var(--error)';
      mCsr.textContent = '28 mL/cmH₂O'; mCsr.style.color = 'var(--error)';
      mTau.textContent = '0.22 s (muy corta)'; mTau.style.color = 'var(--warning)';
      mSurf.textContent = 'Inactivado ⛔'; mSurf.style.color = 'var(--error)';
      mShunt.textContent = '42% (hipoxemia)'; mShunt.style.color = 'var(--error)';

      document.getElementById('stage-pill').textContent = '② SDRA · Colapso en 0.4 s';
      setBar('fx-o2-bar', 'fx-o2-val', 84, '84% SpO₂', '--error');
      setBar('fx-co2-bar', 'fx-co2-val', 48, '54 mmHg', '--warning');
      setBar('fx-pef-bar', 'fx-pef-val', 22, 'Colapso basal', '--error');
      setBar('fx-safe-bar', 'fx-safe-val', 68, 'Atelectrauma', '--error');
      setVerdict('Colapso SDRA', '--error', '¿Por qué falla el ciclo clásico aquí?', 'Al perder surfactante, el pulmón rígido (Csr 28, τ 0.22 s) se vacía y colapsa en <0.6 s. Cada espiración larga (3 s) cierra las bases y dispara el shunt (SpO₂ 84%). Toca ③ SDRA en APRV.');

    } else {
      const tHigh = 5.0, tLow = 0.45, cyc = tHigh + tLow;
      const ta = st.t % cyc;
      const inRel = ta >= tHigh;
      const relFrac = inRel ? Math.exp(-(ta - tHigh) / 0.45) : 1.0;
      const sc = 0.94 + (inRel ? (relFrac - 1.0) * 0.18 : Math.sin(st.t * 2.2) * 0.018);
      const rx = Math.min(w * 0.25, 96) * sc, ry = Math.min(h * 0.31, 72) * sc;

      drawMuscularDiaphragm(ctx, cx, cy + ry * 0.86, rx * 1.25, inRel ? 0.1 : 0.34 + Math.sin(st.t * 2.2) * 0.1, false);
      drawHexMeshInsideLung(ctx, cx - 8, cy + 4, -1, rx, ry, { basalCollapse: 0.06, hexR: 9.2, t: st.t });
      drawHexMeshInsideLung(ctx, cx + 8, cy + 4, 1, rx, ry, { basalCollapse: 0.06, hexR: 9.2, t: st.t });
      drawAnatomicalAirway(ctx, cx, 24, cy - ry * 0.34, rx, { flowDir: inRel ? -1 : 1, valveState: inRel ? 'release' : 'high', t: st.t });

      ctx.fillStyle = inRel ? tc.warning : tc.primary; ctx.font = `bold ${Math.round(11 * fs)}px sans-serif`; ctx.textAlign = 'center';
      ctx.fillText(inRel ? '⚡ Liberación ultrabreve (0.45 s): sale CO₂ y corta al 75% antes de colapsar' : '✓ Presión alta sostenida (91% ciclo): recluta bases lentas sin colapso', cx, h - 10);

      bTitle.textContent = '③ SDRA en APRV · Reclutamiento sostenido + corte precoz';
      bTitle.style.color = 'var(--primary)';
      bBadge.textContent = inRel ? '⚡ LIBERACIÓN 0.45 s' : '✓ P ALTA SOSTENIDA';
      bBadge.style.color = inRel ? 'var(--warning)' : 'var(--success)';
      mCsr.textContent = '42 mL/cmH₂O'; mCsr.style.color = 'var(--primary)';
      mTau.textContent = 'Corte < 3τ (75%)'; mTau.style.color = 'var(--success)';
      mSurf.textContent = 'Bases reclutadas'; mSurf.style.color = 'var(--success)';
      mShunt.textContent = '14% (bajó 28%)'; mShunt.style.color = 'var(--success)';

      document.getElementById('stage-pill').textContent = inRel ? '⚡ Liberación 0.45 s (sale CO₂)' : '③ SDRA en APRV · Reclutado';
      setBar('fx-o2-bar', 'fx-o2-val', 95, '95% SpO₂', '--chart-1');
      setBar('fx-co2-bar', 'fx-co2-val', 72, '43 mmHg', '--chart-2');
      setBar('fx-pef-bar', 'fx-pef-val', 75, '75% PEF ✓', '--success');
      setBar('fx-safe-bar', 'fx-safe-val', 76, 'MAP 76 mmHg', '--success');
      setVerdict('Reclutado', '--success', 'La lógica fisiológica de APRV en acción', 'Mantener P alta el 91% del ciclo da tiempo a los alvéolos lentos para abrirse (shunt baja de 42% a 14%) y cortar la liberación en 0.45 s evita que vuelvan a colapsar.');
    }
  }

  // =========================================================================
  // STEP 2: CLASSIC VS APRV ANATOMICAL MESH + CRYSTAL-CLEAR RELEASE PHASE
  // =========================================================================
  function renderLevel2() {
    const tn = st.t % 4.0;
    const normInsp = tn < 1.0;
    const normFrac = normInsp ? Math.sin((tn / 1.0) * Math.PI * 0.5) : Math.exp(-(tn - 1.0) / 0.55);
    const normCollapse = st.l2Sick ? Math.max(0, Math.min(1, (0.55 - normFrac) / 0.55)) : 0;

    document.getElementById('l2-norm-phase').textContent = normInsp ? 'INSPIRA (1s)' : 'ESPIRA (3s)';
    document.getElementById('l2-norm-txt').textContent = st.l2Sick
      ? (normCollapse > 0.35 ? 'Malla basal colapsada en espiración (atelectrauma)' : 'Reapertura brusca de la malla')
      : 'Malla sana estable en todo el ciclo';

    {
      const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-l2-norm'));
      const tc = getColors();
      ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.56;
      const sc = 0.82 + normFrac * 0.18;
      const rx = Math.min(w * 0.37, 74) * sc, ry = Math.min(h * 0.34, 62) * sc;
      drawMuscularDiaphragm(ctx, cx, cy + ry * 0.85, rx * 1.15, normInsp ? normFrac * 0.55 : 0.1, false);
      drawHexMeshInsideLung(ctx, cx - 5, cy, -1, rx, ry, { basalCollapse: normCollapse, hexR: 8.5, t: st.t });
      drawHexMeshInsideLung(ctx, cx + 5, cy, 1, rx, ry, { basalCollapse: normCollapse, hexR: 8.5, t: st.t });
      drawAnatomicalAirway(ctx, cx, 10, cy - ry * 0.38, rx, { flowDir: normInsp ? 1 : -1, t: st.t });
    }

    const tHigh = 5.0;
    const cycA = tHigh + st.l2Gate;
    const ta = st.t % cycA;
    const inRel = ta >= tHigh;
    const relFrac = inRel ? Math.exp(-(ta - tHigh) / 0.45) : 1.0;
    const endPct = Math.round(Math.exp(-st.l2Gate / 0.45) * 100);
    const highBoost = (st.l2High - 14) / 20 * 0.14;
    const aprvSc = 0.88 + highBoost + (inRel ? (relFrac - 1.0) * 0.24 : Math.sin(st.t * 2.2) * 0.015);
    const aprvCollapse = (st.l2Sick && endPct < 48)
      ? Math.min(1, (inRel ? (1 - relFrac) * 1.15 : 0.35) * ((50 - endPct) / 30))
      : 0;
    const aprvStress = st.l2High >= 31 ? (st.l2High - 29) / 6 : 0;

    const ap = document.getElementById('l2-aprv-phase');
    if (inRel) {
      ap.textContent = 'LIBERACIÓN'; ap.style.color = 'var(--warning)';
    } else {
      ap.textContent = 'FASE ALTA'; ap.style.color = 'var(--success)';
    }
    const pctHigh = Math.round((tHigh / cycA) * 100);
    document.getElementById('l2-aprv-txt').textContent = (st.l2Sick && endPct < 48)
      ? '⚠ Liberación muy larga: la malla basal alcanzó a colapsar'
      : `${pctHigh}% del ciclo abierto · liberación corta (${st.l2Gate.toFixed(2)} s)`;
    document.getElementById('stage-pill').textContent = inRel ? '⚡ EN LIBERACIÓN (sale CO₂)' : `✓ En P alta (${pctHigh}% ciclo)`;

    {
      const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-l2-aprv'));
      const tc = getColors();
      ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);
      const cx = w * 0.5, cy = h * 0.59;
      const rx = Math.min(w * 0.37, 74) * aprvSc, ry = Math.min(h * 0.32, 58) * aprvSc;
      drawMuscularDiaphragm(ctx, cx, cy + ry * 0.85, rx * 1.15, inRel ? 0.1 : 0.35 + Math.sin(st.t * 2.2) * 0.12, false);
      drawHexMeshInsideLung(ctx, cx - 5, cy, -1, rx, ry, { basalCollapse: aprvCollapse, stress: aprvStress, hexR: 8.5, t: st.t });
      drawHexMeshInsideLung(ctx, cx + 5, cy, 1, rx, ry, { basalCollapse: aprvCollapse, stress: aprvStress, hexR: 8.5, t: st.t });
      drawAnatomicalAirway(ctx, cx, 24, cy - ry * 0.38, rx, {
        flowDir: inRel ? -1 : 1,
        valveState: inRel ? 'release' : 'high',
        t: st.t
      });
    }

    const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-l2'));
    const tc = getColors(), fs = fontScale();
    ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);
    const padL = 38, padR = 12, padT = 24, padB = 18, pw = w - padL - padR, ph = h - padT - padB;
    const winSec = 11.0;
    const mapY = p => padT + ph - (Math.max(0, Math.min(36, p)) / 36) * ph;

    for (let px = 0; px <= pw; px += 3) {
      const s = (px / pw) * winSec + st.t;
      if ((s % cycA) >= tHigh) {
        ctx.fillStyle = tc.warning; ctx.globalAlpha = 0.22;
        ctx.fillRect(padL + px, padT, 3.5, ph);
      }
    }
    ctx.globalAlpha = 1;

    ctx.strokeStyle = tc.border; ctx.strokeRect(padL, padT, pw, ph);
    ctx.font = `bold ${Math.round(11 * fs)}px sans-serif`; ctx.textAlign = 'left';
    const leg1 = '━━ APRV (arriba ~90%)';
    ctx.fillStyle = tc.c1; ctx.fillText(leg1, padL + 4, 14);
    const leg1W = ctx.measureText(leg1).width;
    ctx.fillStyle = tc.warning; ctx.fillText('█ Fase de Liberación (cae para botar CO₂)', padL + leg1W + 14, 14, Math.max(80, pw - leg1W - 18));

    ctx.font = `${Math.round(10 * fs)}px ui-monospace, monospace`; ctx.fillStyle = tc.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    [0, 15, 30].forEach(tk => ctx.fillText(tk, padL - 5, mapY(tk)));

    ctx.beginPath(); ctx.strokeStyle = tc.muted; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
    for (let px = 0; px <= pw; px += 2) {
      const s = (px / pw) * winSec + st.t;
      const val = (s % 4.0) < 1.0 ? 22 : 6;
      px === 0 ? ctx.moveTo(padL + px, mapY(val)) : ctx.lineTo(padL + px, mapY(val));
    }
    ctx.stroke(); ctx.setLineDash([]);

    ctx.beginPath(); ctx.strokeStyle = tc.c1; ctx.lineWidth = 2.8;
    for (let px = 0; px <= pw; px += 2) {
      const s = (px / pw) * winSec + st.t;
      const val = (s % cycA) < tHigh ? st.l2High : 0;
      px === 0 ? ctx.moveTo(padL + px, mapY(val)) : ctx.lineTo(padL + px, mapY(val));
    }
    ctx.stroke();

    const spo2 = st.l2Sick
      ? Math.min(99, Math.max(82, Math.round(78 + (st.l2High - 12) * 1.0 - (endPct < 48 ? 10 : 0))))
      : 99;
    const co2 = Math.max(28, Math.min(68, Math.round(60 - st.l2Gate * 32)));
    const map = Math.max(56, Math.round(92 - Math.max(0, st.l2High - 16) * 1.25));
    setBar('fx-o2-bar', 'fx-o2-val', spo2, `${spo2}% SpO₂`, spo2 < 90 ? '--error' : '--chart-1');
    setBar('fx-co2-bar', 'fx-co2-val', ((75 - co2) / 47) * 100, `${co2} mmHg`, co2 > 50 ? '--warning' : '--chart-2');
    setBar('fx-pef-bar', 'fx-pef-val', endPct, `${endPct}% PEF`, (endPct >= 50 && endPct <= 78) ? '--success' : (endPct < 50 ? '--error' : '--warning'));
    setBar('fx-safe-bar', 'fx-safe-val', map, `MAP ${map} mmHg`, map < 66 ? '--warning' : '--success');

    if (!st.l2Sick) {
      setVerdict('Pulmón Sano', '--success', 'Sano: ambos modos mantienen abierto el pulmón', `En pulmón sano el surfactante evita el colapso incluso en VM clásica. Toca "2° SDRA (Colapsa)" a la izquierda para ver la gran diferencia con APRV.`);
    } else if (endPct < 48) {
      setVerdict('Colapso basal', '--error', 'Liberación demasiado larga (colapso)', `En SDRA con T baja en ${st.l2Gate.toFixed(2)} s salió demasiado aire (${endPct}% PEF): las bases rojas se aplastan en cada ciclo. Acórtala hacia 0.40–0.50 s.`);
    } else if (st.l2High >= 31) {
      setVerdict('Presión alta', '--warning', 'Ojo: P alta excesiva', `Mantener ${st.l2High} cmH₂O sostiene buen O₂ (${spo2}%), pero aprieta el retorno venoso (MAP baja a ${map} mmHg).`);
    } else {
      setVerdict('Estable', '--success', 'SDRA abierto + Liberación segura', `El pulmón pasa ${pctHigh}% del ciclo abierto en ${st.l2High} cmH₂O y solo libera ${st.l2Gate.toFixed(2)} s (corte ${endPct}% PEF) para eliminar CO₂.`);
    }
  }

  // =========================================================================
  // STEP 3: 4 KNOBS + ANNOTATED CURVE + LIVE CYCLE CALCULATOR
  // =========================================================================
  function renderLevel3() {
    const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-l3'));
    const tc = getColors(), fs = fontScale();
    ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);
    const padL = 46, padR = 16, padT = 26, padB = 34, pw = w - padL - padR, ph = h - padT - padB;
    const winSec = 11.5;
    const mapY = p => padT + ph - (Math.max(0, Math.min(38, p)) / 38) * ph;

    const cyc = st.l3Th + st.l3Tl;
    const pLow = Math.min(st.l3Pl, st.l3Ph - 4);
    const shift = st.t % cyc;

    for (let px = 0; px <= pw; px += 3) {
      const sec = (px / pw) * winSec + shift;
      const inHigh = (sec % cyc) < st.l3Th;
      ctx.fillStyle = inHigh ? tc.c1 : tc.warning;
      ctx.globalAlpha = inHigh ? 0.08 : 0.20;
      ctx.fillRect(padL + px, padT, 3.5, ph);
    }
    ctx.globalAlpha = 1;

    ctx.strokeStyle = tc.border; ctx.strokeRect(padL, padT, pw, ph);
    ctx.font = `${Math.round(11 * fs)}px ui-monospace, monospace`; ctx.fillStyle = tc.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    [0, 10, 20, 30].forEach(tk => {
      const yy = mapY(tk);
      ctx.strokeStyle = tc.border; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + pw, yy); ctx.stroke();
      ctx.globalAlpha = 1; ctx.fillText(tk, padL - 6, yy);
    });

    ctx.beginPath();
    for (let px = 0; px <= pw; px += 2) {
      const sec = (px / pw) * winSec + shift;
      const inC = sec % cyc;
      let pVal = inC < st.l3Th ? st.l3Ph : pLow;
      if (st.l3Spont && inC < st.l3Th) pVal += Math.sin(sec * 2.8) * 1.4;
      if (px === 0) ctx.moveTo(padL + px, mapY(0));
      ctx.lineTo(padL + px, mapY(pVal));
    }
    ctx.lineTo(padL + pw, mapY(0)); ctx.closePath();
    ctx.fillStyle = tc.c1; ctx.globalAlpha = 0.14; ctx.fill(); ctx.globalAlpha = 1;

    ctx.beginPath(); ctx.strokeStyle = tc.c1; ctx.lineWidth = 3;
    for (let px = 0; px <= pw; px += 2) {
      const sec = (px / pw) * winSec + shift;
      const inC = sec % cyc;
      let pVal = inC < st.l3Th ? st.l3Ph : pLow;
      if (st.l3Spont && inC < st.l3Th) pVal += Math.sin(sec * 2.8) * 1.4;
      px === 0 ? ctx.moveTo(padL + px, mapY(pVal)) : ctx.lineTo(padL + px, mapY(pVal));
    }
    ctx.stroke();

    const pmean = (st.l3Ph * st.l3Th + pLow * st.l3Tl) / cyc;
    ctx.beginPath(); ctx.strokeStyle = tc.success; ctx.setLineDash([6, 4]); ctx.lineWidth = 1.8;
    ctx.moveTo(padL, mapY(pmean)); ctx.lineTo(padL + pw, mapY(pmean)); ctx.stroke(); ctx.setLineDash([]);

    const yH = mapY(st.l3Ph), yL = mapY(pLow);
    ctx.font = `bold ${Math.round(11 * fs)}px sans-serif`; ctx.textAlign = 'left';
    ctx.fillStyle = tc.c1; ctx.fillText(`1. P alta = ${st.l3Ph} cmH₂O (expande el pulmón)`, padL + 8, Math.max(padT + 14, yH - 12));
    ctx.fillStyle = tc.success; ctx.fillText(`2. T alta = ${st.l3Th.toFixed(1)} s · P media ≈ ${pmean.toFixed(1)} cmH₂O`, padL + 8, Math.min(padT + ph - 32, mapY(pmean) + 16));
    ctx.fillStyle = tc.warning; ctx.fillText(`4. T baja = ${st.l3Tl.toFixed(2)} s (franja amarilla = liberación CO₂)`, padL + 8, padT + ph + 16);
    ctx.fillStyle = tc.c5; ctx.textAlign = 'right'; ctx.fillText(`3. P baja = ${pLow}`, padL + pw - 8, Math.max(padT + 16, yL - 10));

    const relRate = 60.0 / cyc;
    const pctHigh = (st.l3Th / cyc) * 100;
    document.getElementById('l3-calc-summary').textContent = `P alta ${st.l3Ph} · P baja ${pLow} · T alta ${st.l3Th.toFixed(1)}s · T baja ${st.l3Tl.toFixed(2)}s`;
    document.getElementById('calc-tcyc').textContent = `${cyc.toFixed(2)} s`;
    document.getElementById('calc-tcyc-f').textContent = `${st.l3Th.toFixed(1)} + ${st.l3Tl.toFixed(2)}`;
    document.getElementById('calc-fr').textContent = `${relRate.toFixed(1)} /m`;
    document.getElementById('calc-fr-f').textContent = `60 / ${cyc.toFixed(2)}`;
    document.getElementById('calc-pct').textContent = `${pctHigh.toFixed(1)}%`;
    document.getElementById('calc-pct-f').textContent = `${st.l3Th.toFixed(1)} / ${cyc.toFixed(2)}`;
    document.getElementById('calc-pm').textContent = `${pmean.toFixed(2)}`;

    const endPct = Math.round(Math.exp(-st.l3Tl / 0.45) * 100);
    const vRel = (st.l3Ph - pLow) * 26 * (1 - Math.exp(-st.l3Tl / 0.45));
    const ve = (vRel / 1000) * relRate + (st.l3Spont ? 2.1 : 0);
    const co2 = Math.min(88, Math.max(24, Math.round(190 / Math.max(2.0, ve * 0.65))));
    const spo2 = Math.min(99, Math.max(82, Math.round(77 + pmean * 0.85 - (endPct < 48 ? 8 : 0))));
    const map = Math.max(54, Math.round(92 - Math.max(0, pmean - 14) * 1.4));

    document.getElementById('stage-pill').textContent = `${relRate.toFixed(1)} lib/min · ${pctHigh.toFixed(0)}% arriba · Pm ${pmean.toFixed(1)}`;
    setBar('fx-o2-bar', 'fx-o2-val', spo2, `${spo2}% · Pm ${pmean.toFixed(1)}`, spo2 < 90 ? '--warning' : '--chart-1');
    setBar('fx-co2-bar', 'fx-co2-val', ((85 - co2) / 60) * 100, `${co2} mmHg`, co2 > 50 ? '--warning' : '--chart-2');
    setBar('fx-pef-bar', 'fx-pef-val', endPct, `${endPct}% PEF`, (endPct >= 50 && endPct <= 78) ? '--success' : (endPct < 50 ? '--error' : '--warning'));
    setBar('fx-safe-bar', 'fx-safe-val', map, `MAP ${map} mmHg`, map < 65 ? '--error' : '--success');

    if (pLow >= 4) {
      setVerdict('P baja frena', '--warning', 'P baja > 0 frena la salida de aire', `Con P baja en ${pLow} cmH₂O el salto de presión es menor → sale menos CO₂ (${co2} mmHg). En TCAV se programa en 0 y el colapso se controla con T baja.`);
    } else if (endPct < 48) {
      setVerdict('Colapso', '--error', 'T baja demasiado largo', `El flujo cayó a ${endPct}% PEF (<50%): el pulmón pierde volumen y se desrecluta en cada ciclo. Acorta T baja hacia 0.40–0.50 s.`);
    } else if (co2 > 52) {
      setVerdict('Retiene CO₂', '--warning', 'Pocas liberaciones por minuto', `Con T alta = ${st.l3Th.toFixed(1)} s solo hay ${relRate.toFixed(1)} liberaciones/min → PaCO₂ sube a ${co2}. Acorta T alta hacia 4.0 s.`);
    } else {
      setVerdict('Equilibrado', '--success', 'Ciclo APRV bien balanceado', `El paciente pasa ${pctHigh.toFixed(1)}% del tiempo en P alta (P media ${pmean.toFixed(1)}), logrando ${spo2}% SpO₂ y ${co2} mmHg de CO₂ con ${relRate.toFixed(1)} liberaciones/min.`);
    }
  }

  // =========================================================================
  // STEP 4: CRYSTAL-CLEAR 75% CUT IN REAL L/MIN + LIVE ALVEOLUS BELOW
  // =========================================================================
  function renderLevel4() {
    const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-l4-flow'));
    const tc = getColors(), fs = fontScale();
    ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);
    const padL = 62, padR = 16, padT = 24, padB = 30, pw = w - padL - padR, ph = h - padT - padB;
    const winSec = 1.65;
    const pef = st.l4Pef;
    const mapX = s => padL + (s / winSec) * pw;
    const mapY = flowMag => padT + (flowMag / pef) * ph;

    ctx.fillStyle = tc.error; ctx.globalAlpha = 0.11; ctx.fillRect(padL, mapY(0), pw, mapY(pef * 0.50) - mapY(0));
    ctx.fillStyle = tc.success; ctx.globalAlpha = 0.17; ctx.fillRect(padL, mapY(pef * 0.50), pw, mapY(pef * 0.78) - mapY(pef * 0.50));
    ctx.fillStyle = tc.warning; ctx.globalAlpha = 0.11; ctx.fillRect(padL, mapY(pef * 0.78), pw, mapY(pef) - mapY(pef * 0.78));
    ctx.globalAlpha = 1;

    ctx.strokeStyle = tc.border; ctx.strokeRect(padL, padT, pw, ph);

    ctx.font = `${Math.round(11 * fs)}px ui-monospace, monospace`; ctx.fillStyle = tc.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    [0, 0.25, 0.50, 0.75, 1.0].forEach(frac => {
      const mag = Math.round(pef * frac);
      const yy = mapY(mag);
      ctx.strokeStyle = tc.border; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + pw, yy); ctx.stroke();
      ctx.globalAlpha = 1; ctx.fillText(mag === 0 ? '0 L/m' : `-${mag}`, padL - 6, yy);
    });

    ctx.font = `bold ${Math.round(10.5 * fs)}px sans-serif`; ctx.textAlign = 'right';
    ctx.fillStyle = tc.error; ctx.fillText('PELIGRO: <50% · Se vacía demasiado (colapso)', padL + pw - 8, mapY(pef * 0.22));
    ctx.fillStyle = tc.success; ctx.fillText('META: 50–75% · Corte ideal (queda aire adentro)', padL + pw - 8, mapY(pef * 0.64));
    ctx.fillStyle = tc.warning; ctx.fillText('>78% · Corte muy rápido (retiene CO₂)', padL + pw - 8, mapY(pef * 0.90));

    const t0 = 0.14;
    const tPeak = t0 + L4_RAMP;
    const tCut = Math.min(winSec - 0.08, t0 + st.l4Tl);
    const decay = l4Decay(st.l4Tl, st.l4Tau);
    const endPct = Math.round(decay * 100);
    const cutFlow = Math.round(pef * decay);

    ctx.beginPath(); ctx.strokeStyle = tc.muted; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
    for (let s = tCut; s <= winSec; s += 0.01) {
      const mag = pef * Math.exp(-Math.max(0, s - tPeak) / st.l4Tau);
      s === tCut ? ctx.moveTo(mapX(s), mapY(mag)) : ctx.lineTo(mapX(s), mapY(mag));
    }
    ctx.stroke(); ctx.setLineDash([]);

    ctx.beginPath(); ctx.strokeStyle = tc.c1; ctx.lineWidth = 3.2;
    ctx.moveTo(mapX(0), mapY(0));
    ctx.lineTo(mapX(t0), mapY(0));
    ctx.lineTo(mapX(Math.min(tPeak, tCut)), mapY(pef));
    for (let s = Math.min(tPeak, tCut); s <= tCut; s += 0.008) {
      ctx.lineTo(mapX(s), mapY(pef * Math.exp(-Math.max(0, s - tPeak) / st.l4Tau)));
    }
    ctx.lineTo(mapX(tCut), mapY(0));
    ctx.lineTo(mapX(winSec), mapY(0));
    ctx.stroke();

    ctx.strokeStyle = tc.warning; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(mapX(t0), padT - 6); ctx.lineTo(mapX(tCut), padT - 6); ctx.stroke();
    ctx.font = `bold ${Math.round(10.5 * fs)}px sans-serif`; ctx.fillStyle = tc.warning; ctx.textAlign = 'center';
    ctx.fillText(`T baja = ${st.l4Tl.toFixed(2)} s`, (mapX(t0) + mapX(tCut)) / 2, padT - 13);

    const dotCol = (endPct >= 50 && endPct <= 78) ? tc.success : (endPct < 50 ? tc.error : tc.warning);
    ctx.beginPath(); ctx.arc(mapX(tCut), mapY(cutFlow), 7, 0, Math.PI * 2);
    ctx.fillStyle = dotCol; ctx.fill(); ctx.strokeStyle = tc.fg; ctx.lineWidth = 2; ctx.stroke();

    ctx.font = `bold ${Math.round(11.5 * fs)}px ui-monospace, monospace`; ctx.fillStyle = dotCol; ctx.textAlign = 'left';
    const lblX = Math.min(padL + pw - 145, mapX(tCut) + 12);
    ctx.fillText(`Corte: -${cutFlow} L/m (${endPct}%)`, lblX, Math.max(padT + 14, mapY(cutFlow)));

    ctx.fillStyle = tc.primary; ctx.textAlign = 'left';
    ctx.fillText(`Pico -${pef} L/m`, mapX(t0) + 6, mapY(pef) - 8);

    document.getElementById('l4-b-pef').textContent = `−${pef} L/min`;
    document.getElementById('l4-b-cut').textContent = `−${cutFlow} L/min`;
    document.getElementById('l4-b-math').textContent = `${cutFlow} / ${pef} = ${endPct}%`;
    document.getElementById('l4-b-math').style.color = dotCol;

    const ipeep = Number((28 * decay).toFixed(1));
    document.getElementById('l4-ipeep-val').textContent = `${ipeep.toFixed(1)} cmH₂O`;
    document.getElementById('l4-ipeep-val').style.color = dotCol;
    const iBar = document.getElementById('l4-ipeep-bar');
    iBar.style.width = `${Math.max(6, Math.min(100, endPct))}%`;
    iBar.style.background = dotCol;

    {
      const mCanvas = sizeCanvas(document.getElementById('canvas-l4-mesh'));
      drawAlveolarAcinusMesh(mCanvas.ctx, mCanvas.w, mCanvas.h, endPct, ipeep, st.t);
    }
    const alvLbl = document.getElementById('l4-alv-lbl');
    const capTxt = document.getElementById('l4-cap-txt');
    alvLbl.style.color = dotCol;

    if (endPct < 50) {
      alvLbl.textContent = 'MALLA COLAPSADA ⛔';
      capTxt.textContent = 'Capilar morado (Shunt): sangre pasa sin recibir O₂ porque la malla colapsó.';
      document.getElementById('l4-alv-explain').innerHTML = `Dejaste salir aire hasta <strong>−${cutFlow} L/min (${endPct}%)</strong>: casi no quedó colchón (${ipeep} cmH₂O). Las paredes hexagonales se <strong>aplastan</strong> y sufren atelectrauma al reabrirse. Acorta T baja.`;
    } else if (endPct > 78) {
      alvLbl.textContent = 'CO₂ RETENIDO ⚠';
      capTxt.textContent = 'Hexágonos abiertos pero con gas CO₂ acumulado adentro (falta ventilación).';
      document.getElementById('l4-alv-explain').innerHTML = `Cortaste muy pronto en <strong>−${cutFlow} L/min (${endPct}%)</strong>: la malla queda abierta (${ipeep} cmH₂O), pero salió muy poco aire y el <strong>CO₂ se acumula</strong>.`;
    } else {
      alvLbl.textContent = 'MALLA ABIERTA ✓';
      capTxt.textContent = 'Sangre se oxigena en rojo brillante alrededor de los hexágonos abiertos.';
      document.getElementById('l4-alv-explain').innerHTML = `¡Exacto! Aunque P baja = 0, al cortar en <strong>−${cutFlow} L/min (${endPct}%)</strong> quedan <strong>${ipeep} cmH₂O</strong> dentro de la malla: bota CO₂ y las paredes compartidas evitan el colapso.`;
    }

    const co2 = Math.min(92, Math.max(28, Math.round(32 + (endPct - 45) * 0.72)));
    const spo2 = endPct < 50 ? Math.max(82, Math.round(96 - (50 - endPct) * 0.35)) : 96;
    document.getElementById('stage-pill').textContent = `${st.l4Name} · Corte ${endPct}% · Auto-PEEP ${ipeep}`;
    setBar('fx-o2-bar', 'fx-o2-val', spo2, `${spo2}% SpO₂`, spo2 < 90 ? '--error' : '--chart-1');
    setBar('fx-co2-bar', 'fx-co2-val', ((92 - co2) / 64) * 100, `${co2} mmHg`, co2 > 54 ? '--warning' : '--chart-2');
    setBar('fx-pef-bar', 'fx-pef-val', endPct, `${endPct}% PEF`, (endPct >= 50 && endPct <= 78) ? '--success' : (endPct < 50 ? '--error' : '--warning'));
    setBar('fx-safe-bar', 'fx-safe-val', Math.min(100, ipeep * 3.8), `Auto-PEEP ${ipeep}`, endPct < 50 ? '--error' : (endPct > 78 ? '--warning' : '--success'));

    if (endPct >= 50 && endPct <= 78) {
      setVerdict('Corte ideal', '--success', `Corte al ${endPct}% PEF (Zona Verde)`, `Salió aire suficiente para limpiar CO₂ (${co2} mmHg) y quedó un colchón interno de ${ipeep} cmH₂O manteniendo abierta la malla alveolar.`);
    } else if (endPct < 50) {
      setVerdict('Colapso', '--error', `Corte muy bajo (${endPct}% < 50%)`, `T baja de ${st.l4Tl.toFixed(2)} s vació demasiado el pulmón: perdiste la presión protectora (${ipeep} cmH₂O). Acorta T baja a la izquierda.`);
    } else {
      setVerdict('Muy corto', '--warning', `Corte muy alto (${endPct}% > 78%)`, `Apenas salió gas durante ${st.l4Tl.toFixed(2)} s → sube PaCO₂ (${co2} mmHg). En EPOC esto ocurre porque los bronquios frenan la salida.`);
    }
  }

  // =========================================================================
  // STEP 5: FULL ARTISTIC THORACIC ANATOMY (HEXAGONAL LUNG MESH + HEART + AIRWAY)
  // =========================================================================
  function renderLevel5() {
    const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-l5'));
    const tc = getColors(), fs = fontScale();
    ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);

    const cx = w * 0.5, cy = h * 0.50;
    const breath = Math.sin(st.t * 2.6);

    if (st.l5Danger === 'psili') {
      const pVent = 28;
      const pTot = pVent + st.l5Pmus;
      const danger = pTot > 34;
      const stress = Math.max(0, Math.min(1, (pTot - 28) / 18));
      const col = danger ? tc.error : (pTot > 30 ? tc.warning : tc.success);
      const effortWave = Math.max(0, breath) * (st.l5Pmus / 22);
      const rx = Math.min(w * 0.27, 108) * (1 + effortWave * 0.14);
      const ry = Math.min(h * 0.30, 88) * (1 + effortWave * 0.18);

      ctx.fillStyle = tc.primary; ctx.font = `bold ${Math.round(11.5 * fs)}px sans-serif`; ctx.textAlign = 'center';
      ctx.fillText(`Ventilador empuja desde arriba: +${pVent} cmH₂O`, cx, 18);

      drawMuscularDiaphragm(ctx, cx, cy + ry * 0.90 + effortWave * 14, rx * 1.32, 0.25 + effortWave * 0.95, danger);
      if (st.l5Pmus >= 6) {
        ctx.strokeStyle = tc.error; ctx.lineWidth = 2.6;
        [-rx * 0.6, 0, rx * 0.6].forEach(dx => {
          const ay = cy + ry * 0.88 + effortWave * 12;
          ctx.beginPath(); ctx.moveTo(cx + dx, ay - 6); ctx.lineTo(cx + dx, ay + 12);
          ctx.moveTo(cx + dx - 5, ay + 6); ctx.lineTo(cx + dx, ay + 12); ctx.lineTo(cx + dx + 5, ay + 6); ctx.stroke();
        });
      }

      drawHexMeshInsideLung(ctx, cx - 10, cy, -1, rx, ry, { stress, hexR: 10, t: st.t });
      drawHexMeshInsideLung(ctx, cx + 10, cy, 1, rx, ry, { stress, hexR: 10, t: st.t });
      drawAnatomicalAirway(ctx, cx, 26, cy - ry * 0.36, rx, { flowDir: 1, t: st.t });

      const pillW = Math.min(w - 24, 240);
      ctx.fillStyle = tc.card; ctx.globalAlpha = 0.92;
      ctx.fillRect(cx - pillW / 2, cy - 16, pillW, 38);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = col; ctx.lineWidth = 1.8;
      ctx.strokeRect(cx - pillW / 2, cy - 16, pillW, 38);
      ctx.fillStyle = tc.fg; ctx.font = `bold ${Math.round(12 * fs)}px ui-monospace, monospace`;
      ctx.fillText(`Ptp real = ${pVent} + ${st.l5Pmus} = ${pTot} cmH₂O`, cx, cy - 1);
      ctx.fillStyle = col; ctx.font = `bold ${Math.round(10 * fs)}px sans-serif`;
      ctx.fillText(danger ? '⛔ SOBREESTIRAMIENTO DE MALLA (P-SILI)' : '✓ Estiramiento seguro de la malla', cx, cy + 14);

      ctx.fillStyle = tc.error; ctx.font = `bold ${Math.round(11 * fs)}px sans-serif`;
      ctx.fillText(`Diafragma jala hacia abajo: −${st.l5Pmus} cmH₂O`, cx, h - 10);

      document.getElementById('stage-pill').textContent = `Pantalla marca 28 · Real = ${pTot} cmH₂O`;
      setBar('fx-o2-bar', 'fx-o2-val', 95, '95% SpO₂', '--chart-1');
      setBar('fx-co2-bar', 'fx-co2-val', 75, '38 mmHg', '--chart-2');
      setBar('fx-pef-bar', 'fx-pef-val', 68, '68% PEF', '--success');
      setBar('fx-safe-bar', 'fx-safe-val', Math.min(100, pTot * 2), `Ptp ${pTot} cmH₂O`, danger ? '--error' : '--success');
      setVerdict(danger ? 'Peligro P-SILI' : 'Seguro', danger ? '--error' : '--success',
        danger ? `Presión real oculta: ${pTot} cmH₂O` : `Esfuerzo suave controlado (${pTot} cmH₂O)`,
        danger ? `La pantalla solo muestra 28, pero el esfuerzo violento del paciente (−${st.l5Pmus}) se SUMA y desgarra la malla alveolar. Trata fiebre/dolor y titula sedación.`
               : `Con esfuerzo suave (Pmus ${st.l5Pmus}) el diafragma ayuda a ventilar las bases sin lesionar la malla.`);

    } else if (st.l5Danger === 'copd') {
      const obs = st.l5Obs / 100;
      const trap = 1 + obs * 0.24 + Math.sin(st.t * 1.8) * 0.03;
      const col = obs > 0.50 ? tc.error : tc.warning;
      const rx = Math.min(w * 0.28, 112) * trap;
      const ry = Math.min(h * 0.30, 88) * trap;

      ctx.fillStyle = col; ctx.font = `bold ${Math.round(11.5 * fs)}px sans-serif`; ctx.textAlign = 'center';
      ctx.fillText(`Bronquio inflamado (${st.l5Obs}% obstrucción) → aire NO sale en 0.5 s`, cx, 18);

      drawMuscularDiaphragm(ctx, cx, cy + ry * 0.90, rx * 1.25, 0.85, false);
      drawHexMeshInsideLung(ctx, cx - 10, cy + 4, -1, rx, ry, { trapMist: obs, hexR: 11.5, t: st.t });
      drawHexMeshInsideLung(ctx, cx + 10, cy + 4, 1, rx, ry, { trapMist: obs, hexR: 11.5, t: st.t });
      drawAnatomicalAirway(ctx, cx, 26, cy - ry * 0.34, rx, { flowDir: -1, obstruction: obs, t: st.t * 0.35 });

      const autoPeep = Math.round(10 + obs * 14);
      const co2 = Math.round(46 + obs * 48);
      ctx.fillStyle = col; ctx.font = `bold ${Math.round(11.5 * fs)}px ui-monospace, monospace`;
      ctx.fillText(`Hiperinsuflación · Auto-PEEP ${autoPeep} cmH₂O · PaCO₂ ${co2} mmHg`, cx, h - 10);

      document.getElementById('stage-pill').textContent = `EPOC · Auto-PEEP ${autoPeep} · Contraindicado`;
      setBar('fx-o2-bar', 'fx-o2-val', Math.round(95 - obs * 12), `${Math.round(95 - obs * 12)}% SpO₂`, '--warning');
      setBar('fx-co2-bar', 'fx-co2-val', Math.max(10, 95 - co2), `${co2} mmHg`, '--error');
      setBar('fx-pef-bar', 'fx-pef-val', Math.round(62 + obs * 28), `${Math.round(62 + obs * 28)}% PEF`, '--error');
      setBar('fx-safe-bar', 'fx-safe-val', Math.min(100, autoPeep * 4), `Atrapamiento ${autoPeep}`, '--error');
      setVerdict('Contraindicado', '--error', 'Atrapamiento aéreo en EPOC / Asma', `Con bronquios estrechos (${st.l5Obs}%), 0.5 s es demasiado corto para vaciar la malla pulmonar: se infla cada ciclo, retiene CO₂ (${co2} mmHg) y aplana el diafragma.`);

    } else {
      const phVal = st.l5Ph;
      const squeeze = Math.max(0, (phVal - 16) / 20);
      const map = Math.round(88 - squeeze * 38);
      const danger = map < 65;
      const col = danger ? tc.error : (map < 72 ? tc.warning : tc.success);
      const rx = Math.min(w * 0.27, 108) * (0.94 + squeeze * 0.22);
      const ry = Math.min(h * 0.31, 90) * (0.94 + squeeze * 0.14);
      const heartGap = Math.max(14, 34 - squeeze * 22);

      ctx.fillStyle = tc.fg; ctx.font = `bold ${Math.round(11.5 * fs)}px sans-serif`; ctx.textAlign = 'center';
      ctx.fillText(`P alta = ${phVal} cmH₂O → ${danger ? '⛔ Pulmones aprietan vena cava y corazón derecho' : '✓ Retorno venoso al corazón conservado'}`, cx, 18);

      drawMuscularDiaphragm(ctx, cx, cy + ry * 0.92, rx * 1.45, 0.35 + squeeze * 0.35, false);
      drawHexMeshInsideLung(ctx, cx - heartGap, cy + 2, -1, rx, ry, { stress: squeeze * 0.75, hexR: 9.5, t: st.t });
      drawHexMeshInsideLung(ctx, cx + heartGap, cy + 2, 1, rx, ry, { stress: squeeze * 0.75, hexR: 9.5, t: st.t });
      drawAnatomicalAirway(ctx, cx, 24, cy - ry * 0.45, rx * 0.85, { flowDir: 1, t: st.t });

      const beat = 1 + Math.sin(st.t * 6.5) * 0.055;
      drawAnatomicalHeart(ctx, cx + 4, cy + 16, Math.min(1.08, h / 290), squeeze, beat, map);

      if (squeeze > 0.3) {
        ctx.strokeStyle = col; ctx.lineWidth = 2.6;
        [-1, 1].forEach(side => {
          const ax = cx + side * (46 - squeeze * 12);
          ctx.beginPath(); ctx.moveTo(ax + side * 22, cy + 12); ctx.lineTo(ax, cy + 12);
          ctx.moveTo(ax + side * 7, cy + 7); ctx.lineTo(ax, cy + 12); ctx.lineTo(ax + side * 7, cy + 17); ctx.stroke();
        });
      }

      ctx.fillStyle = tc.muted; ctx.font = `${Math.round(10.5 * fs)}px sans-serif`;
      ctx.fillText('Vena cava inferior (sangre venosa azul subiendo al corazón derecho)', cx, h - 8);

      document.getElementById('stage-pill').textContent = `P alta ${phVal} → MAP ${map} mmHg`;
      setBar('fx-o2-bar', 'fx-o2-val', 96, '96% SpO₂', '--chart-1');
      setBar('fx-co2-bar', 'fx-co2-val', 70, '44 mmHg', '--chart-2');
      setBar('fx-pef-bar', 'fx-pef-val', 68, '68% PEF', '--success');
      setBar('fx-safe-bar', 'fx-safe-val', Math.max(15, map), `MAP ${map} mmHg`, danger ? '--error' : (map < 72 ? '--warning' : '--success'));
      setVerdict(danger ? 'Hipotensión' : 'Estable', danger ? '--error' : (map < 72 ? '--warning' : '--success'),
        danger ? `Corazón comprimido (MAP ${map} mmHg)` : `Hemodinamia tolerada (MAP ${map} mmHg)`,
        danger ? `Subir P alta a ${phVal} cmH₂O mantiene SpO₂ en 96%, pero la malla hiperinflada aprieta la vena cava y desploma la presión arterial. Baja P alta o evalúa volumen.`
               : `Con P alta en ${phVal} cmH₂O la sangre aún logra llenar bien el ventrículo derecho (MAP ${map} mmHg).`);
    }
  }

  function updateProblemCard(k) {
    st.l5Prob = k;
    const pr = PROBLEMS[k];
    document.getElementById('prob-title').textContent = pr.title;
    document.getElementById('prob-vars').textContent = pr.vars;
    document.getElementById('prob-body').textContent = pr.body;
    document.getElementById('prob-avoid').textContent = pr.avoid;
    document.querySelectorAll('.prob-btn').forEach(b => b.dataset.active = (b.dataset.prob === k) ? 'true' : 'false');
    flashCard('prob-card');
  }

  function renderActive() {
    if (st.lvl === 1) renderLevel1();
    else if (st.lvl === 2) renderLevel2();
    else if (st.lvl === 3) renderLevel3();
    else if (st.lvl === 4) renderLevel4();
    else renderLevel5();
  }

  // Navigation & Global Controls
  document.querySelectorAll('.lvl-tab').forEach(b => b.addEventListener('click', () => setLevel(Number(b.dataset.lvl))));
  document.getElementById('btn-prev').addEventListener('click', () => { if (st.lvl > 1) setLevel(st.lvl - 1); });
  document.getElementById('btn-next').addEventListener('click', () => setLevel(st.lvl < 5 ? st.lvl + 1 : 1));
  document.getElementById('btn-pause').addEventListener('click', e => {
    st.running = !st.running;
    e.target.textContent = st.running ? '⏸ Pausar' : '▶ Reanudar';
  });
  document.getElementById('btn-slow').addEventListener('click', e => {
    st.slowMo = !st.slowMo;
    e.target.dataset.active = st.slowMo ? 'true' : 'false';
    reportChange(st.slowMo ? 'Cámara lenta' : 'Velocidad normal', st.slowMo
      ? 'Animación en <strong>cámara lenta</strong> para observar con detalle el instante en que cae la presión y sale el CO₂.'
      : 'Animación de regreso a <strong>tiempo real</strong>.');
  });
  document.getElementById('btn-theme')?.addEventListener('click', () => { document.documentElement.classList.toggle('light'); renderActive(); });

  // Step 1 Bindings (Healthy -> SDRA -> APRV + 4 Foundation Topics)
  document.querySelectorAll('.l1-state').forEach(b => b.addEventListener('click', () => {
    st.l1State = b.dataset.state;
    document.querySelectorAll('.l1-state').forEach(x => x.dataset.active = (x === b) ? 'true' : 'false');
    const msgs = {
      sano: '<strong>① Pulmón Sano (base):</strong> surfactante intacto, Csr 75 y bases abiertas sin esfuerzo. Así ves primero qué es lo normal antes de entender la enfermedad.',
      sdra: '<strong>② SDRA en VM Clásica:</strong> el edema inactiva el surfactante, Csr cae a 28 y las bases rojas colapsan cada 0.4 s al espirar (shunt 42%, SpO₂ 84%).',
      aprv: '<strong>③ SDRA en APRV:</strong> invertir el ciclo (91% arriba en P alta + liberación breve de 0.45 s) recluta las bases lentas y baja el shunt de 42% a 14%.'
    };
    reportChange(st.l1State === 'sano' ? '① Sano' : (st.l1State === 'sdra' ? '② SDRA' : '③ APRV'), msgs[st.l1State]);
    renderActive();
  }));
  document.querySelectorAll('.l1-topic').forEach(b => b.addEventListener('click', () => {
    updateTopicCard(b.dataset.topic);
    reportChange('Fundamento', `Mostrando <strong>${TOPICS_L1[b.dataset.topic].title}</strong> en la tarjeta central debajo del pulmón.`);
  }));

  // Step 2 Bindings (Healthy First -> SDRA + Release Phase)
  document.getElementById('l2-healthy').addEventListener('click', () => {
    st.l2Sick = false;
    document.getElementById('l2-healthy').dataset.active = 'true';
    document.getElementById('l2-sick').dataset.active = 'false';
    document.getElementById('l2-lung-hint').innerHTML = 'En <strong>Sano</strong> ambos modos mantienen abierta la malla. Toca <strong>2° SDRA</strong> para ver el colapso clásico vs. la protección de APRV.';
    reportChange('1° Pulmón Sano', 'En un <strong>pulmón sano</strong> los alvéolos tienen surfactante normal y no colapsan al espirar. Ahora toca <strong>2° SDRA</strong> para ver el contraste.');
    renderActive();
  });
  document.getElementById('l2-sick').addEventListener('click', () => {
    st.l2Sick = true;
    document.getElementById('l2-healthy').dataset.active = 'false';
    document.getElementById('l2-sick').dataset.active = 'true';
    document.getElementById('l2-lung-hint').innerHTML = 'En <strong>SDRA</strong> mira la izquierda (bases rojas colapsan al espirar) vs. derecha (APRV las mantiene abiertas y solo libera 0.50 s).';
    reportChange('2° Pulmón SDRA', 'En <strong>SDRA</strong> se pierde surfactante: en VM clásica las bases rojas colapsan cada espiración, mientras APRV las mantiene abiertas.');
    renderActive();
  });
  document.getElementById('l2-in-high').addEventListener('input', e => {
    const prev = st.l2High;
    st.l2High = Number(e.target.value);
    document.getElementById('l2-v-high').textContent = st.l2High;
    const dir = st.l2High >= prev ? 'Subiste' : 'Bajaste';
    reportChange(`P alta ${st.l2High}`, `<strong>${dir} P alta (${prev} → ${st.l2High} cmH₂O):</strong> mira subir la línea en la curva. ${st.l2High >= 30 ? 'Oxigena más, pero vigila la caída de MAP.' : 'Modifica el grado de expansión pulmonar y la oxigenación.'}`);
    flashCard('card-fx-o2');
    renderActive();
  });
  document.getElementById('l2-in-gate').addEventListener('input', e => {
    const prev = st.l2Gate;
    st.l2Gate = Number(e.target.value);
    document.getElementById('l2-v-gate').textContent = st.l2Gate.toFixed(2);
    const endPct = Math.round(Math.exp(-st.l2Gate / 0.45) * 100);
    reportChange(`T baja ${st.l2Gate.toFixed(2)}s`, `<strong>Cambiaste la liberación (${prev.toFixed(2)} → ${st.l2Gate.toFixed(2)} s):</strong> mira la franja amarilla hacerse ${st.l2Gate > prev ? 'más ancha' : 'más angosta'}. ${st.l2Sick && endPct < 50 ? '⛔ Salió demasiado aire: las bases colapsan.' : '✓ Corte seguro sin colapso basal.'}`);
    flashCard('card-fx-pef');
    renderActive();
  });
  document.getElementById('btn-release-now').addEventListener('click', () => {
    const cyc = 5.0 + st.l2Gate;
    st.t = Math.floor(st.t / cyc) * cyc + 5.05;
    reportChange('⚡ Liberación', '<strong>¡Mira ahora el pulmón APRV!</strong> La barra superior se puso amarilla: la válvula se abrió, la presión bajó y las partículas muestran el <strong>CO₂ saliendo</strong> antes de volver a subir.');
    renderActive();
  });

  // Step 3 Bindings (4 Knobs & Cycle Calculator)
  document.getElementById('btn-l3-example').addEventListener('click', () => {
    st.l3Ph = 28; st.l3Th = 5.0; st.l3Pl = 0; st.l3Tl = 0.50; st.l3Spont = true;
    document.getElementById('l3-ph').value = '28'; document.getElementById('l3-v-ph').textContent = '28';
    document.getElementById('l3-th').value = '5.0'; document.getElementById('l3-v-th').textContent = '5.0';
    document.getElementById('l3-pl').value = '0'; document.getElementById('l3-v-pl').textContent = '0';
    document.getElementById('l3-tl').value = '0.50'; document.getElementById('l3-v-tl').textContent = '0.50';
    document.getElementById('l3-spont').checked = true;
    reportChange('Ejemplo Guía', 'Cargado tu ejemplo exacto: <strong>28 / 0 / 5.0 s / 0.50 s</strong> → Ciclo <strong>5.50 s</strong>, <strong>10.9 lib/min</strong>, <strong>90.9%</strong> en P alta y <strong>P media 25.45 cmH₂O</strong>.');
    renderActive();
  });
  document.getElementById('l3-ph').addEventListener('input', e => {
    const prev = st.l3Ph; st.l3Ph = Number(e.target.value);
    document.getElementById('l3-v-ph').textContent = st.l3Ph;
    reportChange(`P alta ${st.l3Ph}`, `<strong>${st.l3Ph >= prev ? 'Subiste' : 'Bajaste'} P alta (${prev} → ${st.l3Ph} cmH₂O):</strong> cambia la altura de la meseta y la <strong>P media</strong> en la calculadora. ${st.l3Ph >= 32 ? '⚠ Cuidado con sobredistensión e hipotensión.' : 'Afecta directamente reclutamiento y SpO₂.'}`);
    flashCard('card-fx-o2'); renderActive();
  });
  document.getElementById('l3-th').addEventListener('input', e => {
    const prev = st.l3Th; st.l3Th = Number(e.target.value);
    document.getElementById('l3-v-th').textContent = st.l3Th.toFixed(1);
    const fr = (60 / (st.l3Th + st.l3Tl)).toFixed(1);
    reportChange(`T alta ${st.l3Th.toFixed(1)}s`, `<strong>${st.l3Th >= prev ? 'Alargaste' : 'Acortaste'} T alta (${prev.toFixed(1)} → ${st.l3Th.toFixed(1)} s):</strong> ahora hay <strong>${fr} liberaciones/min</strong>. ${st.l3Th > prev ? 'Más tiempo en P alta (↑O₂), pero menos salidas de CO₂ (↑PaCO₂).' : 'Más liberaciones por minuto → limpia mejor el CO₂.'}`);
    flashCard('card-fx-co2'); renderActive();
  });
  document.getElementById('l3-pl').addEventListener('input', e => {
    const prev = st.l3Pl; st.l3Pl = Number(e.target.value);
    document.getElementById('l3-v-pl').textContent = st.l3Pl;
    reportChange(`P baja ${st.l3Pl}`, `<strong>Cambiaste P baja (${prev} → ${st.l3Pl} cmH₂O):</strong> ${st.l3Pl > 0 ? '⚠ Subir P baja achica el salto de presión, frena la salida del aire y hace retener CO₂. En TCAV suele ir en <strong>0</strong>.' : '✓ En 0 cmH₂O logras el máximo impulso de salida para barrer CO₂ en 0.5 s.'}`);
    flashCard('card-fx-co2'); renderActive();
  });
  document.getElementById('l3-tl').addEventListener('input', e => {
    const prev = st.l3Tl; st.l3Tl = Number(e.target.value);
    document.getElementById('l3-v-tl').textContent = st.l3Tl.toFixed(2);
    const pct = Math.round(Math.exp(-st.l3Tl / 0.45) * 100);
    reportChange(`T baja ${st.l3Tl.toFixed(2)}s`, `<strong>${st.l3Tl >= prev ? 'Alargaste' : 'Acortaste'} T baja (${prev.toFixed(2)} → ${st.l3Tl.toFixed(2)} s):</strong> la franja amarilla cambia de ancho y el corte queda en <strong>${pct}% PEF</strong>. ${pct < 50 ? '⛔ Riesgo de colapso alveolar.' : '✓ Mantiene estabilidad alveolar.'}`);
    flashCard('card-fx-pef'); renderActive();
  });
  document.getElementById('l3-spont').addEventListener('change', e => {
    st.l3Spont = e.target.checked;
    reportChange('Espontánea', st.l3Spont
      ? '<strong>Respiración espontánea activada:</strong> mira las ondas suaves encima de la meseta — aportan ventilación extra y ayudan a bajar el CO₂.'
      : '<strong>Sin respiración espontánea:</strong> toda la eliminación de CO₂ depende solo de las liberaciones mecánicas (PaCO₂ tiende a subir).');
    renderActive();
  });

  // Step 4 Bindings (75% Flow Cut)
  document.getElementById('l4-tl').addEventListener('input', e => {
    const prev = st.l4Tl; st.l4Tl = Number(e.target.value);
    document.getElementById('l4-v-tl').textContent = st.l4Tl.toFixed(2);
    const pct = Math.round(l4Decay(st.l4Tl, st.l4Tau) * 100);
    const cut = Math.round(st.l4Pef * (pct / 100));
    reportChange(`Corte ${pct}%`, `<strong>${st.l4Tl >= prev ? 'Alargaste' : 'Acortaste'} T baja a ${st.l4Tl.toFixed(2)} s:</strong> el punto corta en <strong>−${cut} L/min (${pct}%)</strong>. Mira la malla alveolar de abajo: ${pct < 50 ? 'se aplastó en rojo por falta de aire.' : (pct > 78 ? 'quedó llena, pero casi no salió CO₂.' : 'se mantiene abierta en verde ✓.')}`);
    flashCard('card-fx-pef'); renderActive();
  });
  document.querySelectorAll('.l4-lung').forEach(b => b.addEventListener('click', () => {
    st.l4Tau = Number(b.dataset.tau);
    st.l4Pef = Number(b.dataset.pef);
    st.l4Name = b.dataset.name;
    document.querySelectorAll('.l4-lung').forEach(x => x.dataset.active = (x === b) ? 'true' : 'false');
    reportChange(st.l4Name, `Cambiaste a <strong>${st.l4Name}</strong>: mira cómo cambia la inclinación de la curva de flujo. ${st.l4Tau > 1.4 ? 'En EPOC el aire sale tan lento que casi no baja en 0.5 s (atrapamiento).' : 'Pulsa 🎯 Auto-ajustar para ver el T baja exacto de este pulmón.'}`);
    renderActive();
  }));
  document.getElementById('btn-l4-auto75').addEventListener('click', () => {
    const ideal = Math.max(0.20, Math.min(1.25, Math.round((L4_RAMP + st.l4Tau * 0.288) / 0.05) * 0.05));
    st.l4Tl = ideal;
    document.getElementById('l4-tl').value = String(ideal);
    document.getElementById('l4-v-tl').textContent = ideal.toFixed(2);
    const pct = Math.round(l4Decay(st.l4Tl, st.l4Tau) * 100);
    const cut = Math.round(st.l4Pef * (pct / 100));
    reportChange(`🎯 ${pct}% PEF`, `<strong>Auto-ajustado para ${st.l4Name}:</strong> T baja = <strong>${ideal.toFixed(2)} s</strong> corta en <strong>−${cut} L/min (${pct}%)</strong>. ¡Mira la malla alveolar abierta con aire colchón adentro!`);
    renderActive();
  });

  // Step 5 Bindings (3 Anatomical Dangers + Clinical Matrix)
  document.querySelectorAll('.l5-danger').forEach(b => b.addEventListener('click', () => {
    st.l5Danger = b.dataset.d;
    document.querySelectorAll('.l5-danger').forEach(x => x.dataset.active = (x === b) ? 'true' : 'false');
    document.getElementById('l5-ctrl-psili').classList.toggle('hidden', st.l5Danger !== 'psili');
    document.getElementById('l5-ctrl-copd').classList.toggle('hidden', st.l5Danger !== 'copd');
    document.getElementById('l5-ctrl-heart').classList.toggle('hidden', st.l5Danger !== 'heart');
    const msgs = {
      psili: '<strong>Peligro 1 (P-SILI):</strong> mira cómo la presión del ventilador (+28) y el tirón del diafragma hacia abajo se SUMAN estirando el alvéolo.',
      copd: '<strong>Peligro 2 (EPOC):</strong> mira los bronquios estrechos arriba impidiendo que salga el aire en 0.5 s → los pulmones se hiperinflan.',
      heart: '<strong>Peligro 3 (Corazón):</strong> mira cómo los dos pulmones muy inflados empujan hacia el centro apretando la vena cava y el corazón.'
    };
    reportChange('Anatomía', msgs[st.l5Danger]);
    renderActive();
  }));
  document.getElementById('l5-pmus').addEventListener('input', e => {
    st.l5Pmus = Number(e.target.value);
    document.getElementById('l5-v-pmus').textContent = st.l5Pmus;
    reportChange(`Pmus ${st.l5Pmus}`, `Con esfuerzo del diafragma en <strong>−${st.l5Pmus} cmH₂O</strong>, el estiramiento real del alvéolo es <strong>28 + ${st.l5Pmus} = ${28 + st.l5Pmus} cmH₂O</strong>.`);
    renderActive();
  });
  document.getElementById('l5-obs').addEventListener('input', e => {
    st.l5Obs = Number(e.target.value);
    document.getElementById('l5-v-obs').textContent = st.l5Obs;
    reportChange(`Obstrucción ${st.l5Obs}%`, `Al cerrar el bronquio al <strong>${st.l5Obs}%</strong>, mira cómo el canal aéreo se estrecha y los pulmones atrapan más aire y CO₂.`);
    renderActive();
  });
  document.getElementById('l5-ph').addEventListener('input', e => {
    st.l5Ph = Number(e.target.value);
    document.getElementById('l5-v-ph').textContent = st.l5Ph;
    reportChange(`P alta ${st.l5Ph}`, `Con <strong>P alta en ${st.l5Ph} cmH₂O</strong>, mira cómo los pulmones se acercan al centro estrechando la vena cava y bajando la MAP.`);
    renderActive();
  });
  document.querySelectorAll('.prob-btn').forEach(b => b.addEventListener('click', () => {
    updateProblemCard(b.dataset.prob);
    reportChange('Guía Rápida', `Seleccionaste <strong>${PROBLEMS[b.dataset.prob].title}</strong>. Revisa el recuadro de variables y advertencias en el centro.`);
  }));

  // Floating Mouse-Hover Popover (starts with SIGLA!)
  const hp = document.getElementById('hover-popover');
  const hpSigla = document.getElementById('hp-sigla');
  const hpTitle = document.getElementById('hp-title');
  const hpBody = document.getElementById('hp-body');
  let activeTipEl = null;

  function positionPopover(x, y) {
    const pad = 14;
    const pw = hp.offsetWidth || 290, ph = hp.offsetHeight || 90;
    let left = x + pad, top = y + pad;
    if (left + pw > window.innerWidth - 10) left = Math.max(10, x - pw - pad);
    if (top + ph > window.innerHeight - 10) top = Math.max(10, y - ph - pad);
    hp.style.left = `${left}px`; hp.style.top = `${top}px`;
  }
  document.addEventListener('mousemove', e => {
    const target = e.target && e.target.closest ? e.target.closest('[data-tip]') : null;
    if (target) {
      const entry = TIP_DICT[target.dataset.tip];
      if (entry) {
        if (activeTipEl !== target) {
          activeTipEl = target;
          hpSigla.textContent = entry[0];
          hpTitle.textContent = entry[1];
          hpBody.textContent = entry[2];
          hp.classList.remove('hidden');
        }
        positionPopover(e.clientX, e.clientY);
        return;
      }
    }
    if (activeTipEl) { activeTipEl = null; hp.classList.add('hidden'); }
  });
  document.addEventListener('mouseleave', () => { activeTipEl = null; hp.classList.add('hidden'); });

  // Font-size switcher A | A+ | A++
  function applyFontSize(sz) {
    const mode = (sz === 'lg' || sz === 'xl') ? sz : 'md';
    document.documentElement.classList.remove('fs-lg', 'fs-xl');
    if (mode === 'lg') document.documentElement.classList.add('fs-lg');
    else if (mode === 'xl') document.documentElement.classList.add('fs-xl');
    document.querySelectorAll('.fs-btn').forEach(b => b.dataset.active = (b.dataset.fs === mode) ? 'true' : 'false');
    try { localStorage.setItem('vm_font_size', mode); } catch (_) {}
    renderActive();
  }
  document.querySelectorAll('.fs-btn').forEach(b => b.addEventListener('click', () => applyFontSize(b.dataset.fs)));
  try { const savedFs = localStorage.getItem('vm_font_size'); if (savedFs) applyFontSize(savedFs); } catch (_) {}

  window.addEventListener('resize', renderActive);
  window.addEventListener('themechange', renderActive);

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (st.running) { st.t += dt * (st.slowMo ? 0.35 : 1.0); renderActive(); }
    requestAnimationFrame(loop);
  }
  updateTopicCard('que_es');
  updateProblemCard('hypox');
  setLevel(1);
  requestAnimationFrame(loop);
})();
</script>
<script src="../assets/vm-controls-engine.js"></script>
</body>
</html>

```


## 9.5 aprv/index.html (2,111 líneas)

_Simulador 3 · APRV / TCAV™ UCI Avanzado (PIA/Ptp Pac A vs B, DO₂, POCUS de VD, SDRA focal no reclutable, Pendelluft oculto, Drop & Stretch)_

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>APRV / TCAV™ — Simulador Interactivo con Pulmón Vivo</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    :root {
      --background: #101319; --card: #161a22; --content: #1c222d;
      --border: #2a3240; --card-border: #232a37;
      --foreground: #eef2f7; --muted-foreground: #8f9cb2;
      --primary: #4ea8de; --primary-foreground: #081826;
      --success: #34b37e; --warning: #e09f3e; --error: #e05a5a;
      --chart-1: #4ea8de; --chart-2: #34b37e; --chart-3: #e09f3e;
      --chart-4: #e05a5a; --chart-5: #9b87f5;
      --venous: #5b79c9; --arterial: #e05a5a;
    }
    html.light {
      --background: #f3f5f8; --card: #ffffff; --content: #eef2f7;
      --border: #d8e0ea; --card-border: #e4eaf2;
      --foreground: #141a24; --muted-foreground: #5a667c;
      --primary: #0f6cbd; --primary-foreground: #ffffff;
      --success: #188656; --warning: #b86c0e; --error: #c73838;
      --chart-1: #0f6cbd; --chart-2: #188656; --chart-3: #b86c0e;
      --chart-4: #c73838; --chart-5: #6d4aff;
      --venous: #3f5fb5; --arterial: #c73838;
    }
    * { box-sizing: border-box; }
    input[type="range"] { accent-color: var(--primary); height: 6px; border-radius: 999px; cursor: pointer; }
    .seg-btn { transition: background-color 0.14s, color 0.14s, border-color 0.14s, transform 0.08s; }
    .seg-btn:active { transform: scale(0.97); }
    .seg-btn[data-active="true"] { background: var(--primary); color: var(--primary-foreground); border-color: var(--primary); }
    .knob-card { background: var(--content); border: 1px solid var(--card-border); border-radius: 0.65rem; padding: 0.5rem 0.65rem; transition: border-color 0.18s; }
    .knob-card:hover { border-color: var(--border); }
    .step-btn {
      width: 28px; height: 25px; display: inline-flex; align-items: center; justify-content: center;
      border-radius: 0.45rem; border: 1px solid var(--border); background: var(--card);
      font-weight: 700; font-size: 14px; line-height: 1; cursor: pointer; user-select: none;
      transition: background-color 0.12s, border-color 0.12s;
    }
    .step-btn:hover { border-color: var(--primary); color: var(--primary); }
    .quick-pill {
      padding: 0.16rem 0; font-size: 0.75rem; font-family: ui-monospace, monospace; font-weight: 600;
      border-radius: 0.35rem; border: 1px solid var(--border); background: var(--card);
      color: var(--muted-foreground); cursor: pointer; transition: all 0.12s;
    }
    .quick-pill:hover { border-color: var(--primary); color: var(--foreground); }
    .quick-pill[data-active="true"] { background: var(--primary); color: var(--primary-foreground); border-color: var(--primary); }
    .vital-card { background: var(--content); border: 1px solid var(--card-border); border-radius: 0.65rem; padding: 0.55rem 0.7rem; transition: border-color 0.25s; }
    .delta-pill { font-size: 0.72rem; font-family: ui-monospace, monospace; font-weight: 700; padding: 1px 6px; border-radius: 999px; }
    /* Layout-locked typography scaling: root stays 16px so Tailwind spacing, widths, gaps & header NEVER shift! */
    html { font-size: 16px; scrollbar-gutter: stable; --fs: 1; }
    html.fs-lg { --fs: 1.13; }
    html.fs-xl { --fs: 1.25; }
    body { overflow-x: hidden; }
    .font-mono { font-variant-numeric: tabular-nums; }
    main * { min-width: 0; }
    html.fs-lg main .text-xs, html.fs-xl main .text-xs,
    html.fs-lg #hover-popover .text-xs, html.fs-xl #hover-popover .text-xs,
    html.fs-lg [id*="modal"] .text-xs, html.fs-xl [id*="modal"] .text-xs { font-size: calc(0.75rem * var(--fs)) !important; line-height: 1.38 !important; }
    html.fs-lg main .text-sm, html.fs-xl main .text-sm,
    html.fs-lg #hover-popover .text-sm, html.fs-xl #hover-popover .text-sm,
    html.fs-lg [id*="modal"] .text-sm, html.fs-xl [id*="modal"] .text-sm { font-size: calc(0.875rem * var(--fs)) !important; line-height: 1.4 !important; }
    html.fs-lg main .text-base, html.fs-xl main .text-base { font-size: calc(1rem * var(--fs)) !important; line-height: 1.35 !important; }
    html.fs-lg main .text-lg, html.fs-xl main .text-lg { font-size: calc(1.125rem * var(--fs)) !important; line-height: 1.28 !important; }
    html.fs-lg main .text-xl, html.fs-xl main .text-xl { font-size: calc(1.25rem * var(--fs)) !important; line-height: 1.22 !important; }
    html.fs-lg main .text-2xl, html.fs-xl main .text-2xl { font-size: calc(1.5rem * var(--fs)) !important; line-height: 1.15 !important; }
    html.fs-lg main [class*="text-[0."], html.fs-xl main [class*="text-[0."],
    html.fs-lg #hover-popover [class*="text-[0."], html.fs-xl #hover-popover [class*="text-[0."] { font-size: calc(0.76rem * var(--fs)) !important; line-height: 1.35 !important; }
    html.fs-lg .gas-pill, html.fs-xl .gas-pill { font-size: calc(0.82rem * var(--fs)) !important; }
    html.fs-lg #hover-popover, html.fs-xl #hover-popover { max-width: 24rem; font-size: calc(0.8rem * var(--fs)) !important; }
    html.fs-lg header .text-xs { font-size: 0.81rem !important; }
    html.fs-xl header .text-xs { font-size: 0.85rem !important; }
    html.fs-lg header .text-sm { font-size: 0.94rem !important; }
    html.fs-xl header .text-sm { font-size: 1rem !important; }
    .gas-pill {
      display: inline-flex; align-items: center; justify-content: center;
      min-width: 3.4rem; padding: 0.14rem 0.4rem; border-radius: 0.4rem;
      font-family: ui-monospace, monospace; font-weight: 800; font-size: 0.8rem;
      line-height: 1.25; font-variant-numeric: tabular-nums; transition: background-color 0.22s, color 0.22s;
    }
    .gas-ok { background: #1e8e00; color: #ffffff; }
    .gas-warn { background: #ea580c; color: #ffffff; }
    .gas-err { background: #dc2626; color: #ffffff; }
    .gas-plain { background: var(--card); color: var(--foreground); border: 1px solid var(--border); }
    canvas { display: block; width: 100%; height: 100%; }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
    [data-tip] { cursor: help; }
    span[data-tip], label[data-tip] { text-decoration: underline dotted var(--border); text-underline-offset: 2px; }
    div[data-tip], button[data-tip], select[data-tip], canvas[data-tip] { text-decoration: none; }
    button[data-tip], select[data-tip] { cursor: pointer; }
    div[data-tip] { cursor: default; }
    #hover-popover {
      position: fixed; z-index: 95; max-width: 21rem; pointer-events: none;
      background: var(--card); color: var(--foreground);
      border: 1.5px solid var(--primary); border-radius: 0.65rem;
      padding: 0.6rem 0.75rem; box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45);
      font-size: 0.8rem; line-height: 1.4;
    }
  </style>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,700;1,800&family=Barlow:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&family=IBM+Plex+Mono:wght@500;600;700&family=Outfit:wght@600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../assets/vm-design-system.css" />
</head>
<body class="bg-[var(--background)] text-[var(--foreground)] antialiased m-0 p-0 min-h-screen flex flex-col text-sm">

  <!-- TOP BAR: LEVEL SWITCHER + 4 APRV CLINICAL PRESETS + FONT SIZE + ACTIONS -->
  <header class="shrink-0 bg-[var(--card)] border-b border-[var(--border)] px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
    <div class="flex flex-wrap items-center gap-2 min-w-0">
      <div class="flex items-center gap-0.5 bg-[var(--content)] p-0.5 rounded-lg border border-[var(--border)] shrink-0">
        <button id="lvl-1" class="seg-btn px-2.5 py-1 text-xs font-bold rounded-md cursor-pointer" data-lvl="1" data-active="false" data-tip="lvl1">1 · Básico</button>
        <button id="lvl-2" class="seg-btn px-2.5 py-1 text-xs font-bold rounded-md cursor-pointer" data-lvl="2" data-active="true" data-tip="lvl2">2 · TCAV™</button>
        <button id="lvl-3" class="seg-btn px-2.5 py-1 text-xs font-bold rounded-md cursor-pointer" data-lvl="3" data-active="false" data-tip="lvl3">3 · Avanzado</button>
      </div>

      <div class="flex flex-wrap items-center gap-1 bg-[var(--content)] p-0.5 rounded-lg border border-[var(--border)]">
        <button class="seg-btn px-2 py-1 text-xs font-semibold rounded-md cursor-pointer" data-case="tcav_optimal" data-active="true" data-tip="case_tcav">1 · TCAV™ Óptimo</button>
        <button class="seg-btn px-2 py-1 text-xs font-semibold rounded-md cursor-pointer" data-case="tlow_long" data-active="false" data-tip="case_tlow">2 · T-low Largo</button>
        <button class="seg-btn px-2 py-1 text-xs font-semibold rounded-md cursor-pointer" data-case="pac_a_psili" data-active="false" data-tip="case_pac_a">3 · Pac. A (P-SILI)</button>
        <button class="seg-btn px-2 py-1 text-xs font-semibold rounded-md cursor-pointer" data-case="pac_b_pia" data-active="false" data-tip="case_pac_b">4 · Pac. B (PIA 22)</button>
        <button class="seg-btn px-2 py-1 text-xs font-semibold rounded-md cursor-pointer" data-case="focal_ards" data-active="false" data-tip="case_focal">5 · SDRA Focal</button>
        <button class="seg-btn px-2 py-1 text-xs font-semibold rounded-md cursor-pointer" data-case="copd_danger" data-active="false" data-tip="case_copd">6 · EPOC (Peligro)</button>
      </div>
    </div>

    <div class="flex flex-wrap items-center gap-1.5">
      <span id="alarm-banner" class="px-2.5 py-1 rounded-md text-xs font-semibold border border-[var(--border)] bg-[var(--content)]" data-tip="alarm">✓ TCAV™ Estable</span>
      <div class="flex items-center gap-0.5 bg-[var(--content)] p-0.5 rounded-lg border border-[var(--border)]" data-tip="font_size" role="group" aria-label="Tamaño de letra">
        <button class="seg-btn fs-btn px-2 py-0.5 text-xs font-bold rounded cursor-pointer" data-fs="md" data-active="true">A</button>
        <button class="seg-btn fs-btn px-2 py-0.5 text-xs font-bold rounded cursor-pointer" data-fs="lg" data-active="false">A+</button>
        <button class="seg-btn fs-btn px-2 py-0.5 text-xs font-bold rounded cursor-pointer" data-fs="xl" data-active="false">A++</button>
      </div>
      <button id="btn-release-now" class="px-2 py-1 text-xs font-semibold rounded-md border border-[var(--border)] bg-[var(--content)] hover:border-[var(--primary)] cursor-pointer" data-tip="release_now">↓ Soltar ahora</button>
      <button id="btn-glossary" class="px-2 py-1 text-xs font-semibold rounded-md border border-[var(--primary)] bg-[var(--content)] text-[var(--primary)] hover:opacity-90 cursor-pointer" data-tip="glossary">📖 Guía & Perlas</button>
      <button id="btn-pause" class="px-2 py-1 text-xs font-medium rounded-md border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-tip="pause">⏸</button>
      <button id="btn-theme" class="px-2 py-1 text-xs font-medium rounded-md border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-tip="theme">☀/☾</button>
    </div>
  </header>

  <!-- SPACIOUS 3-COLUMN PARALLEL COCKPIT -->
  <main class="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 p-3 items-start">

    <!-- COLUMN 1 (3/12): TACTILE 4-KNOB APRV DECK -->
    <aside class="lg:col-span-3 bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 flex flex-col gap-2.5 min-w-0">
      <div class="grid grid-cols-2 gap-1 bg-[var(--content)] p-1 rounded-lg border border-[var(--border)] shrink-0">
        <button id="tab-vent" class="seg-btn py-1 rounded-md text-xs font-semibold cursor-pointer" data-active="true" data-tip="tab_vent">🎛 Controles APRV</button>
        <button id="tab-pat" class="seg-btn py-1 rounded-md text-xs font-semibold cursor-pointer" data-active="false" data-tip="tab_pat">🫁 Pulmón / PIA</button>
      </div>

      <!-- APRV CONTROLS PANE -->
      <div id="pane-vent" class="flex-1 flex flex-col justify-between gap-2 min-h-0">
        <div class="space-y-2">
          <!-- 1. P-high -->
          <div class="knob-card space-y-1.5" id="tile-phigh" data-tip="phigh">
            <div class="flex items-center justify-between gap-1">
              <div>
                <label for="c-phigh" id="lbl-phigh" class="text-xs font-bold text-[var(--primary)]" data-tip="phigh">P-high</label>
                <span id="sub-phigh" class="text-[0.75rem] text-[var(--muted-foreground)] ml-1">Presión alta</span>
              </div>
              <div class="flex items-center gap-1">
                <button class="step-btn" data-step="phigh" data-delta="-2">−</button>
                <span class="font-mono font-bold text-base w-11 text-center tabular-nums"><span id="vc-phigh">24</span></span>
                <button class="step-btn" data-step="phigh" data-delta="2">+</button>
              </div>
            </div>
            <input id="c-phigh" type="range" min="10" max="38" step="1" value="24" class="w-full" />
            <div class="grid grid-cols-4 gap-1">
              <button class="quick-pill" data-qphigh="14" data-active="false">14</button>
              <button class="quick-pill" data-qphigh="24" data-active="true">24</button>
              <button class="quick-pill" data-qphigh="28" data-active="false">28</button>
              <button class="quick-pill" data-qphigh="34" data-active="false">34</button>
            </div>
          </div>

          <!-- 2. T-low (THE STAR KNOB OF TCAV!) -->
          <div class="knob-card space-y-1.5" id="tile-tlow" data-tip="tlow">
            <div class="flex items-center justify-between gap-1">
              <div>
                <label for="c-tlow" id="lbl-tlow" class="text-xs font-bold text-[var(--primary)]" data-tip="tlow">T-low</label>
                <span id="sub-tlow" class="text-[0.75rem] text-[var(--muted-foreground)] ml-1">Freno colapso (s)</span>
              </div>
              <div class="flex items-center gap-1">
                <button class="step-btn" data-step="tlow" data-delta="-0.05">−</button>
                <span class="font-mono font-bold text-base w-12 text-center tabular-nums"><span id="vc-tlow">0.30</span></span>
                <button class="step-btn" data-step="tlow" data-delta="0.05">+</button>
              </div>
            </div>
            <input id="c-tlow" type="range" min="0.15" max="1.40" step="0.05" value="0.30" class="w-full" />
            <div class="grid grid-cols-4 gap-1">
              <button class="quick-pill" data-qtlow="0.25" data-active="false">0.25s</button>
              <button class="quick-pill" data-qtlow="0.35" data-active="false">0.35s</button>
              <button class="quick-pill" data-qtlow="0.45" data-active="false">0.45s</button>
              <button class="quick-pill" data-qtlow="1.10" data-active="false">1.10s</button>
            </div>
          </div>

          <!-- 3. T-high -->
          <div class="knob-card space-y-1.5" id="tile-thigh" data-tip="thigh">
            <div class="flex items-center justify-between gap-1">
              <div>
                <label for="c-thigh" id="lbl-thigh" class="text-xs font-semibold" data-tip="thigh">T-high</label>
                <span id="sub-thigh" class="text-[0.75rem] text-[var(--muted-foreground)] ml-1">Tiempo inflado (s)</span>
              </div>
              <div class="flex items-center gap-1">
                <button class="step-btn" data-step="thigh" data-delta="-0.5">−</button>
                <span class="font-mono font-bold text-sm w-11 text-center tabular-nums"><span id="vc-thigh">4.5</span></span>
                <button class="step-btn" data-step="thigh" data-delta="0.5">+</button>
              </div>
            </div>
            <input id="c-thigh" type="range" min="1.5" max="15.0" step="0.5" value="4.5" class="w-full" />
            <div class="grid grid-cols-4 gap-1">
              <button class="quick-pill" data-qthigh="3.0" data-active="false">3.0s</button>
              <button class="quick-pill" data-qthigh="4.5" data-active="true">4.5s</button>
              <button class="quick-pill" data-qthigh="6.0" data-active="false">6.0s</button>
              <button class="quick-pill" data-qthigh="12.0" data-active="false">12s</button>
            </div>
          </div>

          <!-- 4. P-low -->
          <div class="knob-card space-y-1" id="tile-plow" data-tip="plow">
            <div class="flex items-center justify-between gap-1">
              <div>
                <label for="c-plow" id="lbl-plow" class="text-xs font-semibold" data-tip="plow">P-low</label>
                <span id="sub-plow" class="text-[0.75rem] text-[var(--muted-foreground)] ml-1">Presión baja</span>
              </div>
              <div class="flex items-center gap-1">
                <button class="step-btn" data-step="plow" data-delta="-1">−</button>
                <span class="font-mono font-bold text-sm w-10 text-center tabular-nums"><span id="vc-plow">0</span></span>
                <button class="step-btn" data-step="plow" data-delta="1">+</button>
              </div>
            </div>
            <input id="c-plow" type="range" min="0" max="12" step="1" value="0" class="w-full" />
            <div class="grid grid-cols-3 gap-1">
              <button class="quick-pill" data-qplow="0" data-active="true">0 (TCAV)</button>
              <button class="quick-pill" data-qplow="5" data-active="false">5</button>
              <button class="quick-pill" data-qplow="10" data-active="false">10</button>
            </div>
          </div>

          <!-- 5. Spontaneous Effort (Pmus) + FiO2 -->
          <div id="box-extra" class="space-y-1.5">
            <div class="knob-card space-y-1" id="tile-pmus" data-tip="pmus">
              <div class="flex items-center justify-between gap-1">
                <div>
                  <label for="c-pmus" class="text-xs font-semibold" data-tip="pmus">Esfuerzo (P<sub>mus</sub>)</label>
                  <span class="text-[0.75rem] text-[var(--muted-foreground)] ml-1">Resp. espontánea</span>
                </div>
                <div class="flex items-center gap-1">
                  <button class="step-btn" data-step="pmus" data-delta="-2">−</button>
                  <span class="font-mono font-bold text-sm w-10 text-center tabular-nums"><span id="vc-pmus">5</span></span>
                  <button class="step-btn" data-step="pmus" data-delta="2">+</button>
                </div>
              </div>
              <input id="c-pmus" type="range" min="0" max="20" step="1" value="5" class="w-full" />
              <div class="grid grid-cols-4 gap-1">
                <button class="quick-pill" data-qpmus="0" data-active="false">0</button>
                <button class="quick-pill" data-qpmus="5" data-active="true">5 ✓</button>
                <button class="quick-pill" data-qpmus="12" data-active="false">12</button>
                <button class="quick-pill" data-qpmus="18" data-active="false">18 ⚠</button>
              </div>
            </div>

            <div class="knob-card" id="tile-fio2" data-tip="fio2">
              <div class="flex justify-between text-[0.81rem]"><label for="c-fio2" class="font-medium" data-tip="fio2">FiO₂</label><span class="font-mono font-bold"><span id="vc-fio2">55</span> %</span></div>
              <input id="c-fio2" type="range" min="21" max="100" step="1" value="55" class="w-full mt-1" />
            </div>
          </div>

          <!-- DROP & STRETCH WEANING BUTTON -->
          <button id="btn-drop-stretch" class="w-full py-1.5 px-2.5 text-xs font-bold rounded-lg border border-[var(--success)] bg-[var(--content)] text-[var(--success)] hover:opacity-90 cursor-pointer flex items-center justify-between" data-tip="drop_stretch">
            <span>⬇ Drop &amp; Stretch (Destete)</span>
            <span class="font-mono text-[0.72rem]">−2 P-high · +1s T-high</span>
          </button>

          <!-- LIVE ORDERED IMPACT FEED (IN THE SPACE BELOW CONTROLS!) -->
          <div id="live-change-feed" class="bg-[var(--content)] border border-[var(--primary)]/50 rounded-lg p-2 space-y-1.5" data-tip="live_feed">
            <div class="flex items-center justify-between gap-1 border-b border-[var(--card-border)] pb-1">
              <span class="text-[0.78rem] font-bold text-[var(--primary)]">⚡ Efecto de tu cambio (en vivo)</span>
              <span id="feed-action-pill" class="text-[0.72rem] font-mono font-bold px-1.5 py-0.5 rounded bg-[var(--card)] text-[var(--muted-foreground)]">Listo</span>
            </div>
            <div id="feed-list" class="space-y-1 text-[0.78rem] leading-snug text-[var(--foreground)]">
              <div class="text-[var(--muted-foreground)]">Mueve <strong>P-high</strong>, <strong>T-low</strong> o <strong>T-high</strong>, o compara <strong>Pac. A (P-SILI)</strong> vs <strong>Pac. B (PIA 22)</strong> arriba.</div>
            </div>
          </div>
        </div>

        <div class="pt-1 border-t border-[var(--card-border)] flex items-center justify-between text-[0.78rem] font-mono text-[var(--muted-foreground)]">
          <span data-tip="rr_rel">Ciclos/min: <strong id="m-rr-rel" class="text-[var(--foreground)]">12.4</strong></span>
          <span data-tip="th_pct">Relación: <strong id="m-th-pct" class="text-[var(--primary)]">93%</strong> en T-high</span>
        </div>
      </div>

      <!-- PATIENT / LUNG MECHANICS + PIA / RECRUITABILITY PANE -->
      <div id="pane-pat" class="hidden space-y-2.5 text-xs">
        <div class="text-[0.81rem] text-[var(--muted-foreground)] leading-snug">
          Ajusta el pulmón, la <strong>Presión Intraabdominal (PIA)</strong> y si el SDRA es <strong>reclutable</strong> o <strong>focal</strong>.
        </div>
        <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2.5 space-y-1" data-tip="pia">
          <div class="flex justify-between font-semibold text-[var(--primary)]"><span data-tip="pia">Presión Intraabdom. (PIA)</span><span class="font-mono font-bold"><span id="v-pia">6</span> mmHg</span></div>
          <input id="p-pia" type="range" min="0" max="25" step="1" value="6" class="w-full" />
          <div class="text-[0.74rem] text-[var(--muted-foreground)]">PIA alta (&gt;12 mmHg, ej. pancreatitis/obesidad) eleva P<sub>pl</sub> basal y reduce la P<sub>tp</sub> real.</div>
        </div>
        <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2.5 space-y-1.5" data-tip="recruit_mode">
          <div class="flex justify-between font-medium"><span data-tip="recruit_mode">Fenotipo de Reclutabilidad</span><span id="v-recr-lbl" class="font-mono font-bold text-[var(--success)]">Difuso ✓</span></div>
          <div class="grid grid-cols-2 gap-1">
            <button id="btn-recr-yes" class="seg-btn py-1 text-xs font-semibold rounded border border-[var(--border)] bg-[var(--card)] cursor-pointer" data-active="true">Difuso (Reclutable)</button>
            <button id="btn-recr-no" class="seg-btn py-1 text-xs font-semibold rounded border border-[var(--border)] bg-[var(--card)] cursor-pointer" data-active="false">Focal (No reclutable)</button>
          </div>
        </div>
        <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2.5 space-y-1" data-tip="cst">
          <div class="flex justify-between font-medium"><span data-tip="cst">Complianza (C<sub>st</sub>)</span><span class="font-mono font-bold"><span id="v-cst">38</span> mL/cmH₂O</span></div>
          <input id="p-cst" type="range" min="18" max="75" step="1" value="38" class="w-full" />
        </div>
        <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2.5 space-y-1" data-tip="raw">
          <div class="flex justify-between font-medium"><span data-tip="raw">Resistencia (R<sub>aw</sub>)</span><span class="font-mono font-bold"><span id="v-raw">11</span> cmH₂O/L/s</span></div>
          <input id="p-raw" type="range" min="6" max="26" step="1" value="11" class="w-full" />
        </div>
        <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2.5 space-y-1" data-tip="shunt">
          <div class="flex justify-between font-medium"><span data-tip="shunt">Shunt basal (sin PEEP)</span><span class="font-mono font-bold"><span id="v-shunt">48</span> %</span></div>
          <input id="p-shunt" type="range" min="5" max="60" step="1" value="48" class="w-full" />
        </div>
        <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2.5 space-y-1" data-tip="thresh">
          <div class="flex justify-between font-semibold text-[var(--warning)]"><span data-tip="thresh">Umbral Sobredistensión</span><span class="font-mono font-bold"><span id="v-thresh">28</span> cmH₂O</span></div>
          <input id="p-thresh" type="range" min="18" max="34" step="1" value="28" class="w-full" />
          <div class="text-[0.74rem] text-[var(--muted-foreground)]">Al superar este P-high (o en EPOC / SDRA focal), los capilares ventrales se aplastan (Zona 1) y sobrecargan el VD.</div>
        </div>
      </div>
    </aside>

    <!-- COLUMN 2 (6/12): BIG LIVING 3-ZONE APRV LUNG + DIAPHRAGM (TOP) & APRV WAVEFORMS WITH CAPNO + CURVES MENU (BOTTOM) -->
    <section class="lg:col-span-6 flex flex-col gap-3 min-w-0">

      <!-- TOP: 60FPS LIVING APRV LUNG + RBC + PENDELLUFT + DIAPHRAGM -->
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-2.5 flex flex-col relative">
        <div class="flex flex-wrap items-center justify-between gap-2 px-1 pb-2 shrink-0">
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold" data-tip="lung_stage">Pulmón Vivo APRV (Tráquea → Alvéolos → Sangre)</span>
            <span id="phase-pill" class="px-2 py-0.5 rounded-full text-xs font-mono font-bold border border-[var(--primary)] bg-[var(--content)] text-[var(--primary)]" data-tip="phase_pill">INFLADO · T-high</span>
          </div>
          <div class="flex flex-wrap items-center gap-3 text-xs text-[var(--muted-foreground)]">
            <span data-tip="shunt"><span class="inline-block w-2 h-2 rounded-full mr-1" style="background:var(--venous)"></span>Sangre sin O₂</span>
            <span data-tip="spo2"><span class="inline-block w-2 h-2 rounded-full mr-1" style="background:var(--arterial)"></span>Sangre con O₂</span>
            <span data-tip="pend"><span class="inline-block w-2 h-2 rounded-full mr-1" style="background:var(--warning)"></span>Aplasta vaso / Pendelluft</span>
          </div>
        </div>

        <div class="relative h-[365px] rounded-lg border border-[var(--card-border)] overflow-hidden">
          <canvas id="canvas-lung" class="cursor-help"></canvas>
        </div>
      </div>

      <!-- BOTTOM: APRV PRESSURE + FLOW + CAPNOGRAPHY + ALL CURVES MENU -->
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-2.5 flex flex-col relative">
        <div class="flex flex-wrap items-center justify-between gap-2 px-1 pb-2 shrink-0 text-xs">
          <div class="flex flex-wrap items-center gap-2.5 font-mono tabular-nums">
            <span data-tip="peepi">PEEPi <strong id="m-peepi" class="text-[var(--primary)]">17.3</strong></span>
            <span data-tip="mpaw">Pmva <strong id="m-mpaw">22.3</strong></span>
            <span data-tip="vrel">V<sub>rel</sub> <strong id="m-vrel">340</strong> mL <span id="m-vrel-kg" class="text-[var(--muted-foreground)]">(5.0/kg)</span></span>
            <span id="wrap-pl" data-tip="pl">P<sub>tp</sub> <strong id="m-pl">21.2</strong></span>
            <span id="wrap-pend" data-tip="pend">Pend. <strong id="m-pend">18</strong> mL</span>
            <span id="pef-mini-badge" data-tip="pef" class="px-1.5 py-0.5 rounded font-mono font-bold text-xs border border-[var(--border)] bg-[var(--content)]">72% PEF</span>
          </div>
          <div class="flex items-center gap-1.5 relative">
            <button id="btn-capno-quick" class="seg-btn px-2 py-0.5 text-xs font-semibold rounded border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-active="true" data-tip="capno">Capno</button>
            <button id="btn-curves-menu" class="seg-btn px-2 py-0.5 text-xs font-semibold rounded border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-active="false" data-tip="curves">Curvas ▾</button>
            <select id="sel-window" class="px-1.5 py-0.5 text-xs font-mono rounded border border-[var(--border)] bg-[var(--content)] text-[var(--foreground)] cursor-pointer" data-tip="window_sec">
              <option value="12" selected>12s</option>
              <option value="18">18s</option>
              <option value="30">30s</option>
            </select>
            <!-- Multi-Select Curves Dropdown -->
            <div id="curves-dropdown" class="hidden absolute right-0 top-8 z-40 w-56 bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-2xl p-2.5 space-y-1.5 text-xs">
              <div class="flex items-center justify-between border-b border-[var(--card-border)] pb-1">
                <span class="font-bold">Todas las curvas</span>
                <button id="btn-curves-all" class="text-xs text-[var(--primary)] font-semibold hover:underline cursor-pointer">Activar todas</button>
              </div>
              <label class="flex items-center gap-2 cursor-pointer" data-tip="c_paw"><input id="chk-c-paw" type="checkbox" checked class="accent-[var(--primary)]" /><span class="w-2.5 h-0.5 rounded" style="background:var(--chart-1)"></span><span>Presión (Paw)</span></label>
              <label class="flex items-center gap-2 cursor-pointer" data-tip="pef"><input id="chk-c-flow" type="checkbox" checked class="accent-[var(--primary)]" /><span class="w-2.5 h-0.5 rounded" style="background:var(--chart-2)"></span><span>Flujo (L/min · %PEF)</span></label>
              <label class="flex items-center gap-2 cursor-pointer" data-tip="capno"><input id="chk-c-capno" type="checkbox" checked class="accent-[var(--primary)]" /><span class="w-2.5 h-0.5 rounded" style="background:var(--foreground)"></span><span>Capnografía (EtCO₂)</span></label>
              <label class="flex items-center gap-2 cursor-pointer" data-tip="vrel"><input id="chk-c-vol" type="checkbox" class="accent-[var(--primary)]" /><span class="w-2.5 h-0.5 rounded" style="background:var(--chart-5)"></span><span>Volumen (mL)</span></label>
              <label class="flex items-center gap-2 cursor-pointer" data-tip="c_palv"><input id="chk-c-palv" type="checkbox" checked class="accent-[var(--primary)]" /><span class="w-2.5 h-0.5 rounded" style="background:var(--muted-foreground)"></span><span>P<sub>alv</sub> (alveolar punteada)</span></label>
              <label class="flex items-center gap-2 cursor-pointer" data-tip="pmus"><input id="chk-c-pmus" type="checkbox" class="accent-[var(--primary)]" /><span class="w-2.5 h-0.5 rounded" style="background:#d946ef"></span><span>P<sub>mus</sub> (esfuerzo diafragma)</span></label>
            </div>
          </div>
        </div>

        <div class="relative h-[300px] rounded-lg border border-[var(--card-border)] overflow-hidden" data-tip="waves_box">
          <canvas id="canvas-wave"></canvas>
        </div>
      </div>
    </section>

    <!-- COLUMN 3 (3/12): BIG ICU MONITOR WITH DELTAS + EtCO2 + TCAV %PEF GAUGE + LIVE TREND -->
    <aside class="lg:col-span-3 bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 flex flex-col justify-between gap-2.5 min-w-0">

      <!-- 1. HERO VITALS WITH LIVE DELTA CHIPS -->
      <div class="grid grid-cols-2 gap-1.5 shrink-0">
        <div id="card-spo2" class="vital-card" data-tip="spo2">
          <div class="flex items-center justify-between text-[0.78rem] text-[var(--muted-foreground)]">
            <span class="font-semibold" data-tip="spo2">SpO₂</span>
            <span id="delta-spo2" class="delta-pill bg-[var(--card)] text-[var(--muted-foreground)]">basal</span>
          </div>
          <div class="flex items-baseline justify-between mt-0.5">
            <span id="m-spo2" class="font-mono text-2xl font-extrabold tabular-nums leading-none">96%</span>
            <span id="m-pf" class="font-mono text-[0.75rem] text-[var(--muted-foreground)]" data-tip="pf">P/F 185</span>
          </div>
          <div class="h-4 mt-1"><canvas id="canvas-pleth"></canvas></div>
        </div>

        <div id="card-co2" class="vital-card" data-tip="paco2">
          <div class="flex items-center justify-between text-[0.78rem] text-[var(--muted-foreground)]">
            <span class="font-semibold" data-tip="paco2">PaCO₂</span>
            <span id="delta-co2" class="delta-pill bg-[var(--card)] text-[var(--muted-foreground)]">basal</span>
          </div>
          <div class="flex items-baseline justify-between mt-0.5">
            <span id="m-paco2" class="font-mono text-2xl font-extrabold tabular-nums leading-none">42</span>
            <span id="m-ph" class="font-mono text-[0.75rem] text-[var(--muted-foreground)]" data-tip="ph">pH 7.38</span>
          </div>
          <div class="mt-1.5 pt-1 border-t border-[var(--card-border)] flex items-center justify-between text-[0.75rem] font-mono tabular-nums">
            <span data-tip="etco2" class="text-[var(--muted-foreground)]">EtCO₂ <strong id="m-etco2" class="text-[var(--foreground)]">38</strong></span>
            <span id="m-co2-grad" data-tip="co2grad" class="font-bold text-[var(--success)]">Δ 4</span>
          </div>
          <div class="text-[0.68rem] font-mono text-[var(--muted-foreground)] flex justify-between mt-0.5">
            <span data-tip="capno">Capnografía</span><span id="m-mv-mini" data-tip="mv">MV 7.2</span>
          </div>
        </div>
      </div>

      <!-- 2. TCAV %PEF GAUGE + SHUNT / VD / MAP -->
      <div class="vital-card space-y-1.5 shrink-0">
        <div data-tip="pef">
          <div class="flex items-center justify-between text-[0.78rem]">
            <span class="font-semibold" data-tip="pef">Corte Espiratorio (%PEF)</span>
            <div class="flex items-center gap-1 font-mono">
              <span id="pef-zone-txt" class="text-[0.72rem] font-sans font-semibold text-[var(--success)]">Meta TCAV</span>
              <strong id="m-pef">72%</strong>
            </div>
          </div>
          <!-- Visual 0..100% bar with green 50..75% TCAV target band! -->
          <div class="relative h-2.5 mt-1 rounded-full bg-[var(--card)] overflow-hidden border border-[var(--card-border)]">
            <div class="absolute top-0 bottom-0" style="left:50%;width:25%;background:var(--success);opacity:0.28"></div>
            <div id="bar-pef" class="h-full transition-all duration-150" style="width:72%;background:var(--success)"></div>
          </div>
          <div class="flex justify-between text-[0.68rem] font-mono text-[var(--muted-foreground)] mt-0.5">
            <span>0% Colapso</span><span class="text-[var(--success)]">50–75% TCAV™</span><span>100% Retiene</span>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2 pt-1 border-t border-[var(--card-border)] text-[0.78rem]">
          <div data-tip="shunt">
            <div class="flex justify-between"><span data-tip="shunt">Shunt <span class="text-[0.68rem] text-[var(--muted-foreground)]">(sin O₂)</span></span><strong id="m-shunt" class="font-mono">14%</strong></div>
            <div class="h-1.5 mt-0.5 rounded-full bg-[var(--card)] overflow-hidden"><div id="bar-shunt" class="h-full" style="width:20%;background:var(--success)"></div></div>
          </div>
          <div data-tip="vdvt">
            <div class="flex justify-between"><span data-tip="vdvt">Esp. muerto <span class="text-[0.68rem] text-[var(--muted-foreground)]">(VD/VT)</span></span><strong id="m-vd" class="font-mono">38%</strong></div>
            <div class="h-1.5 mt-0.5 rounded-full bg-[var(--card)] overflow-hidden"><div id="bar-vd" class="h-full" style="width:38%;background:var(--success)"></div></div>
          </div>
        </div>

        <div class="space-y-1.5 pt-1.5 border-t border-[var(--card-border)] font-mono tabular-nums text-[0.76rem]">
          <div class="grid grid-cols-3 gap-1">
            <div data-tip="map"><span class="text-[var(--muted-foreground)] font-sans">MAP </span><strong id="m-map">79</strong></div>
            <div data-tip="co"><span class="text-[var(--muted-foreground)] font-sans">CO </span><strong id="m-co">5.0</strong></div>
            <div class="text-right" data-tip="do2"><span class="text-[var(--muted-foreground)] font-sans">DO₂ </span><strong id="m-do2">920</strong></div>
          </div>
          <div class="grid grid-cols-3 gap-1 pt-1 border-t border-[var(--card-border)]/60">
            <div data-tip="pl"><span class="text-[var(--muted-foreground)] font-sans">P<sub>tp</sub> </span><strong id="m-ptp-card">21.2</strong></div>
            <div data-tip="rv_pocus"><span class="text-[var(--muted-foreground)] font-sans">VD </span><strong id="m-rv" class="font-sans">Normal ✓</strong></div>
            <div class="text-right" data-tip="tau"><span class="text-[var(--muted-foreground)] font-sans">τ </span><strong id="m-tau">0.5s</strong> · <span data-tip="mp"><strong id="m-mp">14</strong>J</span></div>
          </div>
        </div>
      </div>

      <!-- 2B. xLung-STYLE COLLAPSIBLE GASOMETRÍA (CON ALERTA DE COLORES) -->
      <div id="gas-live-card" class="vital-card space-y-1.5 shrink-0">
        <div class="flex items-center justify-between gap-1 pb-1 border-b border-[var(--card-border)]">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="text-xs font-bold" data-tip="gas_panel">Gasometría</span>
            <select id="sel-gas-color" class="bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] rounded px-1.5 py-0.5 text-[0.72rem] font-medium cursor-pointer" data-tip="gas_color_mode">
              <option value="color" selected>Con alerta de colores</option>
              <option value="plain">Sin colores</option>
            </select>
          </div>
          <button id="btn-gas-toggle" class="px-1.5 py-0.5 text-xs font-bold rounded border border-[var(--border)] bg-[var(--card)] cursor-pointer" title="Contraer / Expandir">−</button>
        </div>
        <div id="gas-live-body" class="grid grid-cols-2 gap-x-2.5 gap-y-1 text-[0.76rem]">
          <div class="space-y-1">
            <div class="flex items-center justify-between gap-1" data-tip="ph"><span data-tip="ph">pH</span><span id="gl-ph" class="gas-pill gas-ok">7.39</span></div>
            <div class="flex items-center justify-between gap-1" data-tip="paco2"><span data-tip="paco2">PaCO₂</span><span id="gl-paco2" class="gas-pill gas-ok">41</span></div>
            <div class="flex items-center justify-between gap-1" data-tip="gas_hco3"><span data-tip="gas_hco3">HCO₃⁻</span><span id="gl-hco3" class="gas-pill gas-ok">24</span></div>
            <div class="flex items-center justify-between gap-1" data-tip="gas_be"><span data-tip="gas_be">BE</span><span id="gl-be" class="gas-pill gas-ok">0</span></div>
          </div>
          <div class="space-y-1">
            <div class="flex items-center justify-between gap-1" data-tip="gas_pao2_alv"><span data-tip="gas_pao2_alv">PAO₂</span><span id="gl-pao2-alv" class="gas-pill gas-ok">340</span></div>
            <div class="flex items-center justify-between gap-1" data-tip="gas_pao2"><span data-tip="gas_pao2">PaO₂</span><span id="gl-pao2" class="gas-pill gas-ok">110</span></div>
            <div class="flex items-center justify-between gap-1" data-tip="gas_aa"><span data-tip="gas_aa">D(A−a)</span><span id="gl-aa" class="gas-pill gas-err">230</span></div>
            <div class="flex items-center justify-between gap-1" data-tip="spo2"><span data-tip="spo2">SaO₂</span><span id="gl-sao2" class="gas-pill gas-ok">97</span></div>
          </div>
        </div>
      </div>

      <!-- 3. LIVE TREND <-> T-LOW %PEF MAP -->
      <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2 flex flex-col gap-1 flex-1 min-h-[140px]" data-tip="trend_box">
        <div class="flex items-center justify-between gap-1 shrink-0">
          <div class="flex items-center gap-0.5 bg-[var(--card)] p-0.5 rounded-md border border-[var(--border)]">
            <button id="rtab-trend" class="seg-btn px-2 py-0.5 text-[0.75rem] font-semibold rounded cursor-pointer" data-active="true" data-tip="rtab_trend">📈 Tendencia</button>
            <button id="rtab-tlow" class="seg-btn px-2 py-0.5 text-[0.75rem] font-semibold rounded cursor-pointer" data-active="false" data-tip="rtab_tlow">📊 Mapa T-low</button>
          </div>
          <button id="btn-clear-trend" class="px-1.5 py-0.5 text-[0.72rem] font-medium rounded border border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer" data-tip="clear_trend">↺ Limpiar</button>
        </div>

        <div class="flex-1 min-h-[95px] rounded overflow-hidden">
          <canvas id="canvas-right-chart"></canvas>
        </div>

        <div class="flex justify-between text-[0.68rem] font-mono text-[var(--muted-foreground)] shrink-0">
          <span data-tip="spo2"><span class="inline-block w-2 h-0.5 align-middle mr-0.5" style="background:var(--success)"></span><span id="leg-1">SpO₂</span></span>
          <span data-tip="paco2"><span class="inline-block w-2 h-0.5 align-middle mr-0.5" style="background:var(--warning)"></span><span id="leg-2">PaCO₂</span></span>
          <span data-tip="pef"><span class="inline-block w-2 h-0.5 align-middle mr-0.5" style="background:var(--primary)"></span><span id="leg-3">%PEF</span></span>
        </div>
      </div>

      <!-- 4. PLAIN-SPANISH CAUSE -> EFFECT VERDICT -->
      <div id="verdict-card" class="bg-[var(--content)] border border-[var(--border)] rounded-lg p-2.5 space-y-1 shrink-0" data-tip="verdict">
        <div id="phys-title" class="text-xs font-bold text-[var(--success)]">✓ TCAV™ Óptimo (Pulmón Abierto y Protegido)</div>
        <p id="phys-desc" class="text-[0.81rem] leading-snug text-[var(--foreground)]">
          Pulsa <strong>T-low 1.10s</strong> para ver colapso dorsal, o compara <strong>Pac. A (P-SILI)</strong> vs <strong>Pac. B (PIA 22)</strong> arriba.
        </p>
      </div>
    </aside>
  </main>

  <!-- 3-TAB CLINICAL GUIDE, ICU PEARLS & SELF-ASSESSMENT MODAL -->
  <div id="glossary-modal" class="hidden fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl max-w-2xl w-full max-h-[88vh] flex flex-col shadow-2xl">
      <div class="flex items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-3 shrink-0">
        <div>
          <h2 class="text-sm font-bold">Guía Clínica de Cabecera · APRV / TCAV™</h2>
          <p class="text-xs text-[var(--muted-foreground)]">Fórmulas clave, 5 Perlas de UCI y Autoevaluación Interactiva (P<sub>tp</sub>)</p>
        </div>
        <button id="btn-close-glossary" class="px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--content)] text-xs font-bold cursor-pointer">✕</button>
      </div>

      <div class="flex items-center gap-1.5 px-4 pt-2.5 pb-2 border-b border-[var(--card-border)] shrink-0">
        <button class="seg-btn gtab-btn px-2.5 py-1 rounded-md text-xs font-semibold border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-gtab="siglas" data-active="true">1 · Siglas y Fórmulas</button>
        <button class="seg-btn gtab-btn px-2.5 py-1 rounded-md text-xs font-semibold border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-gtab="perlas" data-active="false">2 · 5 Perlas y Trampas UCI</button>
        <button class="seg-btn gtab-btn px-2.5 py-1 rounded-md text-xs font-semibold border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-gtab="auto" data-active="false">3 · Pac. A vs Pac. B (Ptp)</button>
      </div>

      <div class="p-4 overflow-y-auto space-y-3 text-xs leading-relaxed">
        <!-- TAB 1: SIGLAS Y FORMULAS -->
        <div id="gtab-siglas" class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div class="bg-[var(--content)] p-2.5 rounded-lg"><strong>P-high (P-alta)</strong>: CPAP sostenida 85–90% del ciclo (= P<sub>plat</sub> previa, típico 24–30 cmH₂O). Recluta alvéolos viscoelásticos lentos.</div>
          <div class="bg-[var(--content)] p-2.5 rounded-lg"><strong>P-low = 0 cmH₂O</strong>: Maximiza el gradiente inicial y el PEF para barrer CO₂ en 0.35–0.60 s; el alvéolo <em>jamás</em> ve 0 gracias al corte rápido.</div>
          <div class="bg-[var(--content)] p-2.5 rounded-lg"><strong>T-low al 75% PEF</strong>: Cortar la espiración en <code>0.75 × PEF</code> (SDRA) crea auto-PEEP protectora (PEEPi). Llegar a flujo 0 = atelectrauma masivo.</div>
          <div class="bg-[var(--content)] p-2.5 rounded-lg"><strong>P<sub>mva</sub></strong> = <code>[(P-high·T-high)+(P-low·T-low)] / T<sub>tot</sub></code>. Logra P<sub>mva</sub> de 22–26 cmH₂O sin picos &gt; 28 cmH₂O.</div>
          <div class="bg-[var(--content)] p-2.5 rounded-lg"><strong>P<sub>tp</sub> = P<sub>alv</sub> − P<sub>pl</sub></strong>: Estrés alveolar real. Esfuerzo inspiratorio fuerte (P<sub>pl</sub> negativa) la dispara (&gt;35 = P-SILI); PIA alta (P<sub>pl</sub> positiva) la amortigua.</div>
          <div class="bg-[var(--content)] p-2.5 rounded-lg"><strong>DO₂ = CO × CaO₂ × 10</strong>: Transporte real de O₂ (mL/min). Si SpO₂ sube pero cae el gasto cardíaco (CO), el DO₂ cae y el paciente empeora.</div>
          <div class="bg-[var(--content)] p-2.5 rounded-lg"><strong>τ = C<sub>sr</sub> × R<sub>va</sub></strong>: En SDRA severo τ ≈ 0.20–0.45 s (colapsa en milisegundos). En EPOC τ &gt; 1.5 s → <strong>contraindicación directa</strong> de APRV.</div>
          <div class="bg-[var(--content)] p-2.5 rounded-lg"><strong>Drop &amp; Stretch (Destete)</strong>: Con FiO₂ ≤ 40%, bajar P-high 2 cmH₂O y estirar T-high +0.5–1.0 s cada 2–4 h hasta P-high 12–14 / T-high 12–15 s → CPAP.</div>
        </div>

        <!-- TAB 2: 5 PERLAS Y TRAMPAS DE UCI -->
        <div id="gtab-perlas" class="hidden space-y-2">
          <div class="bg-[var(--content)] p-2.5 rounded-lg border-l-2 border-[var(--warning)]"><strong>1. Trampa del "miedo al P-low = 0":</strong> Subir P-low a 5–10 cmH₂O frena el PEF, retiene CO₂ y obliga a alargar T-low, causando paradójicamente más colapso alveolar.</div>
          <div class="bg-[var(--content)] p-2.5 rounded-lg border-l-2 border-[var(--error)]"><strong>2. Sesgo de la PaO₂ cosmética:</strong> Si subir P-high mejora SpO₂ (90 → 96%) pero desploma el CO y el <strong>DO₂</strong> (o aparece <strong>Septo en D</strong> en POCUS VD), estás dañando al paciente.</div>
          <div class="bg-[var(--content)] p-2.5 rounded-lg border-l-2 border-[var(--primary)]"><strong>3. BiLevel / DuoPAP ≠ APRV:</strong> La diferencia no es el nombre del botón, sino el T-low. Si T-low dura 1.5–2.5 s (flujo llega a 0), es PCV convencional y requiere PEEP extrínseca alta.</div>
          <div class="bg-[var(--content)] p-2.5 rounded-lg border-l-2 border-[var(--error)]"><strong>4. Desconexiones y aspiración abierta:</strong> Desconectar el circuito sin pinzar el TET destruye en 1 segundo el reclutamiento viscoelástico que costó 6–12 horas construir. Usar siempre aspiración cerrada.</div>
          <div class="bg-[var(--content)] p-2.5 rounded-lg border-l-2 border-[var(--warning)]"><strong>5. Algoritmo rápido en cabecera:</strong> ¿Falta O₂? Sube P-high (+2) o T-high (+0.5–1s) / Prono. ¿Sobra CO₂ (pH &lt; 7.25)? Acorta T-high (−0.5s) o permite esfuerzo suave — <strong>jamás alargues T-low a flujo 0</strong>. ¿SDRA focal no reclutable o cor pulmonale refractario? <strong>Salir de APRV.</strong></div>
        </div>

        <!-- TAB 3: AUTOEVALUACION PACIENTE A VS PACIENTE B -->
        <div id="gtab-auto" class="hidden space-y-2.5">
          <div class="bg-[var(--content)] p-2.5 rounded-lg">
            <strong>Escenario idéntico en pantalla:</strong> Ambos pacientes tienen exactamente <code>P-high 28 · P-low 0 · T-high 5.0 s · T-low 0.45 s</code>, pero sufren realidades fisiológicas opuestas según su <strong>Presión Transpulmonar (P<sub>tp</sub> = P<sub>alv</sub> − P<sub>pl</sub>)</strong>:
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div class="bg-[var(--content)] p-3 rounded-lg border border-[var(--error)] space-y-1.5">
              <div class="font-bold text-[var(--error)]">Paciente A · Sepsis + Drive Violento</div>
              <p>Abdomen blando (PIA 5), fiebre 39.5 °C, esfuerzo pleural <strong>−18 cmH₂O</strong>.</p>
              <p class="font-mono font-bold text-[var(--error)]">P<sub>tp</sub> ≈ 28 − (−18) = 46 cmH₂O ⛔</p>
              <p class="text-[var(--muted-foreground)]"><strong>Riesgo inminente de P-SILI / neumotórax y Pendelluft.</strong> Conducta: controlar fiebre/acidosis, titular analgosedación (o BNM + VMI protectora si incontrolable).</p>
              <button id="btn-load-paca" class="w-full py-1.5 rounded bg-[var(--error)] text-white font-bold cursor-pointer hover:opacity-90">▶ Cargar Paciente A en el Simulador</button>
            </div>
            <div class="bg-[var(--content)] p-3 rounded-lg border border-[var(--warning)] space-y-1.5">
              <div class="font-bold text-[var(--warning)]">Paciente B · Pancreatitis (PIA 22 mmHg)</div>
              <p>PIA 22 mmHg (P<sub>pl</sub> basal <strong>+16 cmH₂O</strong>), RASS −3 (esfuerzo suave P<sub>mus</sub> 2).</p>
              <p class="font-mono font-bold text-[var(--warning)]">P<sub>tp</sub> ≈ 28 − (+16) = 12–14 cmH₂O ⚠</p>
              <p class="text-[var(--muted-foreground)]"><strong>Bases sub-reclutadas:</strong> la pared/abdomen consume gran parte de P-high. Conducta: tolera P-high más alto (30–32) guiado por P<sub>tp</sub> y acortar T-low (~0.35 s) al 75% PEF.</p>
              <button id="btn-load-pacb" class="w-full py-1.5 rounded bg-[var(--warning)] text-black font-bold cursor-pointer hover:opacity-90">▶ Cargar Paciente B en el Simulador</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- FLOATING MOUSE-HOVER CLINICAL POPOVER (STARTS WITH SIGLA!) -->
  <div id="hover-popover" class="hidden">
    <div class="flex items-center gap-1.5 mb-1">
      <span id="hp-sigla" class="px-1.5 py-0.5 rounded font-mono text-[0.75rem] font-extrabold bg-[var(--primary)] text-[var(--primary-foreground)] shrink-0"></span>
      <span id="hp-title" class="font-bold text-[0.81rem] text-[var(--primary)] leading-tight"></span>
    </div>
    <div id="hp-body" class="text-[var(--foreground)] text-[0.78rem] leading-snug"></div>
  </div>

<script>
(() => {
  'use strict';

  const CASES = {
    tcav_optimal: {
      vent: { phigh: 24, thigh: 4.5, tlow: 0.30, plow: 0, pmus: 5, fio2: 55 },
      pat: { ibw: 68, cst: 38, raw: 11, baseShunt: 48, overdistThresh: 28, pia: 6, recruitable: true, isCopd: false }
    },
    tlow_long: {
      vent: { phigh: 24, thigh: 4.5, tlow: 1.10, plow: 0, pmus: 4, fio2: 55 },
      pat: { ibw: 68, cst: 38, raw: 11, baseShunt: 48, overdistThresh: 28, pia: 6, recruitable: true, isCopd: false }
    },
    pac_a_psili: {
      vent: { phigh: 28, thigh: 5.0, tlow: 0.45, plow: 0, pmus: 18, fio2: 60 },
      pat: { ibw: 68, cst: 34, raw: 10, baseShunt: 42, overdistThresh: 28, pia: 5, recruitable: true, isCopd: false }
    },
    pac_b_pia: {
      vent: { phigh: 28, thigh: 5.0, tlow: 0.45, plow: 0, pmus: 2, fio2: 75 },
      pat: { ibw: 75, cst: 28, raw: 10, baseShunt: 50, overdistThresh: 34, pia: 22, recruitable: true, isCopd: false }
    },
    focal_ards: {
      vent: { phigh: 29, thigh: 5.0, tlow: 0.40, plow: 0, pmus: 5, fio2: 70 },
      pat: { ibw: 68, cst: 38, raw: 10, baseShunt: 36, overdistThresh: 25, pia: 6, recruitable: false, isCopd: false }
    },
    copd_danger: {
      vent: { phigh: 24, thigh: 4.5, tlow: 0.35, plow: 0, pmus: 5, fio2: 45 },
      pat: { ibw: 68, cst: 65, raw: 22, baseShunt: 18, overdistThresh: 21, pia: 6, recruitable: false, isCopd: true }
    }
  };

  const state = {
    running: true, level: 2, rightTab: 'trend', activeCase: 'tcav_optimal', hoverZone: null,
    windowSec: 12,
    curves: { paw: true, flow: true, capno: true, vol: false, palv: true, pmus: false },
    vent: { ...CASES.tcav_optimal.vent },
    pat: { ...CASES.tcav_optimal.pat },
    baseline: { spo2: 96, paco2: 42 }
  };

  function sao2(pao2, ph, paco2) {
    if (pao2 <= 0.1) return 0;
    const ls = 0.48 * (ph - 7.40) + 0.06 * (Math.log10(40) - Math.log10(Math.max(10, paco2)));
    const ps = pao2 * Math.pow(10, ls);
    return Math.max(0, Math.min(1, 1 / (23400 / (ps * ps * ps + 150 * ps) + 1)));
  }

  // Exact APRV / TCAV physiological evaluator for any (v, p) including PIA/Ppl/Ptp, DO2, RV & Focal ARDS
  function evaluateAprv(v, p) {
    const tCycle = v.thigh + v.tlow;
    const rrRel = 60.0 / tCycle;
    const thFrac = v.thigh / tCycle;
    const dpSet = Math.max(2, v.phigh - v.plow);
    const pia = p.pia ?? 6;
    const recruitable = p.recruitable !== false;

    // Basal pleural pressure rises with intra-abdominal pressure (PIA 22 mmHg -> Ppl ~ +16 cmH2O)
    const pplBasal = 4.0 + Math.max(0, (pia - 6) * 0.75);

    // Expiratory resistance includes circuit + valve (~4 cmH2O/L/s)
    const rExp = p.raw + 4.0;
    const cL = p.cst / 1000.0;
    const tauExp = Math.max(0.18, rExp * cL);

    // Exact TCAV expiratory flow cut-off (%PEF) & intrinsic therapeutic PEEPi
    const decay = Math.exp(-v.tlow / tauExp);
    const pctPef = Math.round(decay * 100);
    const peepi = v.plow + dpSet * decay;
    const mpaw = v.phigh * thFrac + (v.plow + peepi) * 0.5 * (1 - thFrac);

    // Effective transpulmonary driving/distending pressure (Ptp = Palv - Ppl)
    // High PIA cushions P-high; strong spontaneous effort (Pmus) pulls Ppl sharply negative -> P-SILI!
    const pplInsp = pplBasal - v.pmus * 1.05;
    const pl = Math.max(4, v.phigh - pplInsp);
    const ptpEndExp = peepi - pplBasal;

    // Overdistension: guided by transpulmonary threshold (cushioned by PIA, amplified in focal non-recruitable ARDS & COPD!)
    const effThresh = p.overdistThresh + Math.max(0, (pia - 8) * 0.45);
    const focalPenalty = (!recruitable && !p.isCopd) ? Math.max(0, mpaw - 19) * 0.85 : 0;
    const overdistCm = Math.max(0, mpaw - (effThresh - 2.0)) + focalPenalty + (p.isCopd ? Math.max(0, peepi - 10) * 0.65 : 0);
    const cEff = Math.max(14, p.cst * (1.0 - Math.min(0.45, overdistCm * 0.045)));

    // Released tidal volume Vrel (mL & mL/kg PCP)
    const vrel = Math.max(70, Math.min(1050, (cEff * (v.phigh - peepi))));
    const vrelKg = vrel / Math.max(40, p.ibw || 68);

    // Dorsal collapse risk: depends on transpulmonary end-exp pressure (ptpEndExp < 4 in high PIA!) & %PEF < 50%
    const lowPeepiDeficit = Math.max(0, (8.0 + Math.max(0, pplBasal - 4.0) * 0.72) - peepi) / 13.0;
    const lowPefCollapse = Math.max(0, 52 - pctPef) / 52;
    const recrFactor = recruitable ? 0.78 : 0.14; // Focal hepatized lobe barely recruits!
    const recruitScore = Math.max(0, Math.min(1, (mpaw - (6 + Math.max(0, pplBasal - 4) * 0.6)) / 14)) * (1.0 - 0.85 * Math.max(lowPeepiDeficit, lowPefCollapse));

    const shuntRecruited = p.baseShunt * (1.0 - recrFactor * recruitScore);
    const effShunt = Math.max(4, Math.min(54, shuntRecruited + overdistCm * 1.15));

    // Spontaneous breathing during T-high + Hidden Pendelluft (Ventral -> Dorsal gas shift under strong Pmus)
    const spontRR = v.pmus > 0 ? Math.min(28, 10 + v.pmus * 1.1) : 0;
    const spontVt = v.pmus > 0 ? Math.min(520, v.pmus * cEff * 0.85) : 0;
    const mvSpont = (spontVt / 1000.0) * spontRR * thFrac;
    const mvMand = (vrel / 1000.0) * rrRel;
    const mvTot = Math.max(1.2, mvMand + mvSpont);

    // Pendelluft (mL) rises nonlinearly when Pmus > 8 in heterogeneous/stiff lung
    const hetero = Math.max(0.35, (55 - p.cst) / 30);
    const pendelluft = v.pmus > 5 ? Math.round(Math.pow(v.pmus - 5, 1.45) * 4.5 * hetero) : Math.round(v.pmus * 1.2);
    const p01 = Number((v.pmus * 0.34).toFixed(1));

    // Effective Dead Space VD/VT (anatomical + Zona 1 capillary crush + tiny Vrel dead-space amplification)
    const effVtForVd = Math.max(180, Math.max(vrel, spontVt) + Math.min(vrel, spontVt) * 0.2);
    const vdAnat = Math.min(0.62, (2.1 * p.ibw) / effVtForVd);
    const vdZone1 = Math.min(0.28, overdistCm * 0.036);
    const vdEff = Math.min(0.72, Math.max(0.25, vdAnat + 0.04 + vdZone1));

    const va = Math.max(0.6, mvTot * (1.0 - vdEff));
    const vco2 = 215 * (p.ibw / 68);
    const paco2 = Math.min(125, Math.max(20, (0.863 * vco2) / va));

    let lo = 6.7, hi = 7.8;
    for (let i = 0; i < 30; i++) {
      const mid = 0.5 * (lo + hi);
      if (0.0301 * paco2 * Math.pow(10, mid - 6.1) < 24.0 - 14.0 * (mid - 7.40)) lo = mid; else hi = mid;
    }
    const ph = 0.5 * (lo + hi);

    // Hemodynamics & Right Ventricle (U-curve of PVR): gentle Pmus helps venous return; overdistension / focal ARDS / COPD crushes CO & RV!
    const spontBonus = (v.pmus > 0 && v.pmus <= 10) ? Math.min(0.08, v.pmus * 0.012) : 0;
    const itpStress = Math.max(0, mpaw - 14) * 0.014 + overdistCm * 0.048 + (paco2 > 58 ? (paco2 - 58) * 0.004 : 0);
    const co = Math.max(2.1, Math.min(6.2, 5.2 * (1.0 - Math.min(0.56, itpStress) + spontBonus)));
    const map = Math.max(46, Math.min(102, (co / 5.2) * 86));
    const hr = Math.round(78 + Math.max(0, 82 - map) * 1.1 + Math.max(0, paco2 - 45) * 0.35);

    // Right Ventricle POCUS Status (Cor pulmonale when Zona 1 overdistension + hypercapnia/hypoxemia spike PVR)
    const rvLoad = overdistCm * 1.15 + Math.max(0, paco2 - 52) * 0.12 + (!recruitable ? 1.4 : 0) + (p.isCopd && peepi > 12 ? 2.5 : 0);
    const rvStatus = rvLoad >= 5.2 ? 'cor_pulmonale' : (rvLoad >= 2.6 ? 'strain' : 'normal');

    // Alveolar-arterial CO2 gradient & EtCO2 (drops sharply when Zona 1 overdistension or low CO rises!)
    const etco2 = Math.max(10, Math.min(paco2 - 2, paco2 * Math.max(0.32, 1.0 - vdZone1 * 1.65 - 0.08) * Math.pow(co / 5.2, 0.35)));
    const co2Grad = Math.max(1, paco2 - etco2);

    // Oxygenation (alveolar gas + Riley shunt) + True Oxygen Delivery DO2 (mL/min)!
    const fio2 = v.fio2 / 100.0;
    const pAO2 = Math.max(18, fio2 * 713 - paco2 / 0.8);
    const hb = 14.0;
    const ccO2 = 1.34 * hb * sao2(pAO2, ph, paco2) + 0.0031 * pAO2;
    const avDiff = Math.min(8.2, (vco2 / 0.8) / (co * 10.0));
    const qs = effShunt / 100.0;
    const caO2 = Math.max(9.5, ccO2 - (qs / Math.max(0.32, 1.0 - qs)) * avDiff);
    let oLo = 5, oHi = 650;
    for (let i = 0; i < 32; i++) {
      const mid = 0.5 * (oLo + oHi);
      if (1.34 * hb * sao2(mid, ph, paco2) + 0.0031 * mid < caO2) oLo = mid; else oHi = mid;
    }
    const pao2 = 0.5 * (oLo + oHi);
    const spo2 = Math.round(sao2(pao2, ph, paco2) * 100);
    const pf = pao2 / fio2;
    const do2 = Math.round(co * caO2 * 10); // True systemic O2 delivery in mL/min!

    // Mechanical Power (J/min)
    const mp = Math.max(4, 0.098 * rrRel * (vrel / 1000.0) * (v.phigh - 0.5 * (v.phigh - peepi)) + (pendelluft > 60 ? pendelluft * 0.06 : 0));

    const collPct = Math.min(88, Math.round(shuntRecruited * 1.3));
    const overPct = Math.min(85, Math.round(overdistCm * 9.5));
    const openPct = Math.max(8, 100 - collPct - overPct);
    const pefLmin = Math.min(130, ((v.phigh - v.plow) / rExp) * 60);

    return {
      tCycle, rrRel, thFrac, tauExp, pctPef, peepi, mpaw, overdistCm, cEff, vrel, vrelKg,
      effShunt, vdEff, mvTot, mvSpont, pendelluft, pl, pplBasal, ptpEndExp, p01,
      paco2, etco2, co2Grad, ph, pao2, spo2, pf, co, map, hr, do2, rvStatus,
      mp, collPct, overPct, openPct, pefLmin
    };
  }

  const DT = 0.008, MAX_BUFFER_SEC = 30.0, MAX_SAMPLES = Math.round(MAX_BUFFER_SEC / DT);
  const MAX_TREND = 140;
  const sim = {
    t: 0, animT: 0, cycleT: 0, inRelease: false,
    paw: 24, palv: 24, flow: 0, vol: 0.72, spontWave: 0,
    m: evaluateAprv(state.vent, state.pat),
    history: [], trend: [],
    rbcs: Array.from({ length: 24 }, (_, i) => ({ lane: i % 3, u: (i / 24) % 1 })),
    hitZones: []
  };

  function pushTrendPoint() {
    sim.trend.push({ t: sim.t, spo2: sim.m.spo2, paco2: sim.m.paco2, pctPef: sim.m.pctPef });
    if (sim.trend.length > MAX_TREND) sim.trend.shift();
  }

  // Real-time APRV Capnography: big release spike during T-low + smaller spontaneous CO2 waves during T-high!
  function computeAprvCapno(inRelease, tInRel, tlow, spPhase, hasPmus, etco2, raw) {
    const sharkFin = Math.max(0, Math.min(1, (raw - 12) / 14));
    if (inRelease) {
      const f = Math.max(0, Math.min(1, tInRel / Math.max(0.12, tlow)));
      if (f < 0.14) return 0; // Phase I anatomical dead space
      const riseEnd = 0.34 + sharkFin * 0.22;
      if (f < riseEnd) {
        const u = (f - 0.14) / Math.max(0.05, riseEnd - 0.14);
        return etco2 * (0.86 - sharkFin * 0.22) * (0.5 - 0.5 * Math.cos(Math.PI * u));
      }
      const p3 = (f - riseEnd) / Math.max(0.05, 1.0 - riseEnd);
      const base = 0.86 - sharkFin * 0.22;
      return etco2 * (base + (1.0 - base) * p3);
    }
    // During T-high: if patient breathes spontaneously, spontaneous exhalation (spPhase 0.42..0.88) shows a smaller CO2 plateau
    if (hasPmus && spPhase >= 0.42 && spPhase < 0.88) {
      const f = (spPhase - 0.42) / 0.46;
      const peak = etco2 * 0.72;
      if (f < 0.12) return 0;
      if (f < 0.34) {
        const u = (f - 0.12) / 0.22;
        return peak * (0.88 - sharkFin * 0.18) * (0.5 - 0.5 * Math.cos(Math.PI * u));
      }
      const p3 = (f - 0.34) / 0.66;
      const base = 0.88 - sharkFin * 0.18;
      return peak * (base + (1.0 - base) * p3);
    }
    return 0;
  }

  function stepPhysics() {
    const v = state.vent, p = state.pat, m = sim.m;
    const tCycle = v.thigh + v.tlow;
    sim.t += DT;
    sim.cycleT = (sim.cycleT + DT) % tCycle;
    sim.inRelease = sim.cycleT >= v.thigh;

    const rExp = p.raw + 4.0, rInsp = p.raw;
    const C = m.cEff / 1000.0;
    const vHighTarget = Math.max(0.35, C * v.phigh);
    let pmusNow = 0, spPhase = 0, tInRel = 0;

    if (!sim.inRelease) {
      // T-high plateau + spontaneous breaths riding on top!
      const tInHigh = sim.cycleT;
      const spontPeriod = 2.6;
      spPhase = (tInHigh % spontPeriod) / spontPeriod;
      pmusNow = (v.pmus > 0 && spPhase < 0.38) ? v.pmus * Math.sin(Math.PI * (spPhase / 0.38)) : 0;
      sim.spontWave = pmusNow / Math.max(1, v.pmus);

      const ramp = Math.min(1, tInHigh / 0.14);
      sim.paw = v.plow + (v.phigh - v.plow) * ramp - pmusNow * 0.16;
      const palvTarget = sim.vol / C;
      sim.flow = (sim.paw + pmusNow - palvTarget) / rInsp;
      sim.vol = Math.max(0.05, Math.min(vHighTarget * 1.45, sim.vol + sim.flow * DT));
      sim.palv = sim.vol / C;
    } else {
      // T-low rapid release! Flow peaks negatively then decays toward %PEF!
      sim.spontWave = 0;
      tInRel = sim.cycleT - v.thigh;
      sim.paw = v.plow;
      const palvNow = sim.vol / C;
      sim.flow = (sim.paw - palvNow) / rExp;
      sim.vol = Math.max(0.02, sim.vol + sim.flow * DT);
      sim.palv = sim.vol / C;
    }

    const capno = computeAprvCapno(sim.inRelease, tInRel, v.tlow, spPhase, v.pmus > 0, m.etco2, p.raw);
    sim.history.push({
      t: sim.t, paw: sim.paw, palv: sim.palv, flow: sim.flow * 60,
      vol: Math.max(0, sim.vol * 1000), capno, pmus: -pmusNow, inRelease: sim.inRelease
    });
    if (sim.history.length > MAX_SAMPLES) sim.history.shift();
  }

  function updatePhysiology(alpha = 0.96) {
    const eq = evaluateAprv(state.vent, state.pat);
    const m = sim.m;
    const lerp = (a, b) => a + alpha * (b - a);
    Object.keys(eq).forEach(k => {
      if (typeof eq[k] === 'number') m[k] = lerp(m[k] ?? eq[k], eq[k]);
    });
    m.spo2 = Math.round(m.spo2);
    m.pctPef = Math.round(m.pctPef);
    m.pendelluft = Math.round(m.pendelluft);
  }

  function prewarm(sec = 10) {
    sim.history = []; sim.trend = []; sim.t = 0; sim.cycleT = 0;
    sim.m = evaluateAprv(state.vent, state.pat);
    sim.vol = Math.max(0.35, (sim.m.cEff / 1000.0) * state.vent.phigh);
    const steps = Math.round(sec / DT);
    for (let i = 0; i < steps; i++) stepPhysics();
    state.baseline = { spo2: sim.m.spo2, paco2: Math.round(sim.m.paco2) };
    for (let k = 0; k < 14; k++) sim.trend.push({ t: sim.t - (14 - k) * 0.5, spo2: sim.m.spo2, paco2: sim.m.paco2, pctPef: sim.m.pctPef });
  }

  function getColors() {
    const cs = getComputedStyle(document.documentElement);
    const g = k => cs.getPropertyValue(k).trim();
    return {
      bg: g('--canvas-bg') || g('--content'), card: g('--card'), border: g('--border'), fg: g('--foreground'), muted: g('--muted-foreground'),
      c1: g('--chart-1'), c2: g('--chart-2'), c3: g('--chart-3'), c4: g('--chart-4'), c5: g('--chart-5'),
      primary: g('--primary'), success: g('--success'), warning: g('--warning'), error: g('--error'),
      venous: g('--venous') || g('--chart-5') || '#3b6e8c', arterial: g('--arterial') || g('--error') || '#cf5637'
    };
  }

  function sizeCanvas(canvas, defW = 560, defH = 260) {
    const dpr = window.devicePixelRatio || 1;
    const r = canvas.getBoundingClientRect();
    const w = Math.max(120, Math.round(r.width || defW)), h = Math.max(24, Math.round(r.height || defH));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  /* =====================================================================
     INTUITIVE LIVING APRV LUNG (ACUARELA BOTÁNICA): TRACHEA -> BRONCHI -> ALVEOLI
     ===================================================================== */
  function drawAlveolarCluster(ctx, cx, cy, rBase, openness, pinched, col, fillCol, tc) {
    const collapsed = openness < 0.48;
    const scaleY = collapsed ? 0.42 : 1.0;
    const r = Math.max(4.8, rBase * (0.42 + openness * 0.52));
    const offsets = [[-r * 0.78, r * 0.22], [r * 0.78, r * 0.22], [0, -r * 0.46]];

    // Delicate curved botanical bronchiole stem
    ctx.strokeStyle = tc.muted; ctx.lineWidth = 1.9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - r * 1.65, cy - r * 0.15); ctx.quadraticCurveTo(cx - r * 1.1, cy - r * 0.12, cx - r * 0.6, cy); ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, scaleY);
    // Soft Acuarela Botánica outer watercolor wash halo
    ctx.beginPath(); ctx.arc(0, 0, r * 1.56, 0, Math.PI * 2);
    ctx.fillStyle = fillCol; ctx.globalAlpha = collapsed ? 0.10 : 0.14; ctx.fill();
    offsets.forEach(([ox, oy]) => {
      ctx.beginPath(); ctx.arc(ox, oy, r * 0.90, 0, Math.PI * 2);
      ctx.fillStyle = fillCol; ctx.globalAlpha = collapsed ? 0.24 : 0.30; ctx.fill();
      ctx.globalAlpha = 0.88; ctx.strokeStyle = col; ctx.lineWidth = pinched ? 2.1 : 1.5; ctx.stroke();
    });
    if (pinched) {
      ctx.beginPath(); ctx.arc(0, 0, r * 1.68, 0, Math.PI * 2);
      ctx.strokeStyle = tc.error; ctx.globalAlpha = 0.6; ctx.setLineDash([3, 2]); ctx.lineWidth = 1.4; ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 1;
    }
    ctx.restore();

    if (collapsed) {
      ctx.font = '700 8.5px "IBM Plex Mono", ui-monospace, monospace'; ctx.fillStyle = tc.error; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('✖ CERRADO', cx, cy + 1);
    } else if (pinched) {
      ctx.font = '700 8px "IBM Plex Mono", ui-monospace, monospace'; ctx.fillStyle = tc.warning; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('⚠ APLASTA', cx, cy);
    }
  }

  function getFontScale() {
    const cl = document.documentElement.classList;
    return cl.contains('fs-xl') ? 1.16 : (cl.contains('fs-lg') ? 1.09 : 1.0);
  }

  function drawLivingLung(dtAnim) {
    const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-lung'), 640, 365);
    const tc = getColors();
    const fsc = getFontScale();
    const m = sim.m, v = state.vent, p = state.pat;
    ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);

    sim.hitZones = [];
    const relDropFrac = sim.inRelease ? Math.min(1, (v.phigh - sim.palv) / Math.max(4, v.phigh - v.plow)) : 0;
    const overFrac = Math.min(1.0, m.overdistCm / 7);
    const collapseRisk = Math.max(0, Math.min(1, (52 - m.pctPef) / 42));

    const laneSpeeds = [
      Math.max(0.05, 0.36 * (1 - overFrac * 0.85) * (m.co / 5.2)),
      Math.max(0.14, 0.38 * (1 - overFrac * 0.30) * (m.co / 5.2)),
      Math.max(0.18, 0.42 * (m.co / 5.2))
    ];
    for (const rbc of sim.rbcs) rbc.u = (rbc.u + laneSpeeds[rbc.lane] * dtAnim) % 1;

    const airX = 50, zoneX = 100, zoneW = w - zoneX - 12;
    const topY = 28, diaphH = 42, totalH = h - topY - diaphH - 8;
    const gap = 8, rowH = (totalH - gap * 2) / 3;

    // 1. HORIZONTAL CRYSTAL-CLEAR AIRWAY STATUS PILL AT TOP-LEFT
    const isExp = sim.inRelease;
    const airCol = isExp ? tc.warning : tc.primary;
    drawRoundedRect(ctx, 6, 4, zoneX - 12, 20, 5);
    ctx.fillStyle = airCol; ctx.globalAlpha = 0.18; ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = airCol; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.font = `700 ${Math.round(10 * fsc)}px ui-monospace, monospace`; ctx.fillStyle = airCol; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(isExp ? '↑ AIRE SALE' : '↓ AIRE ENTRA', 6 + (zoneX - 12) / 2, 14);

    // Anatomical Trachea with cartilage rings + 3 Bronchi branching straight into the 3 lung zones!
    const airW = Math.max(12, Math.min(20, 22 - p.raw * 0.45));
    const tracheBot = topY + totalH - rowH * 0.48;
    ctx.fillStyle = airCol; ctx.globalAlpha = 0.14;
    drawRoundedRect(ctx, airX - airW / 2, topY, airW, tracheBot - topY + 6, 6); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = airCol; ctx.lineWidth = 1.8; ctx.stroke();

    // Subtle tracheal cartilage rings so it instantly reads as a trachea!
    ctx.strokeStyle = tc.muted; ctx.globalAlpha = 0.35; ctx.lineWidth = 1;
    for (let ry = topY + 10; ry < tracheBot; ry += 10) {
      ctx.beginPath(); ctx.moveTo(airX - airW / 2 + 2, ry); ctx.lineTo(airX + airW / 2 - 2, ry); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // 3 Horizontal Bronchi connecting Trachea -> each lung zone
    for (let zi = 0; zi < 3; zi++) {
      const by = topY + zi * (rowH + gap) + rowH * 0.46;
      ctx.strokeStyle = airCol; ctx.lineWidth = 5; ctx.globalAlpha = 0.25;
      ctx.beginPath(); ctx.moveTo(airX + airW / 2, by); ctx.lineTo(zoneX + 2, by); ctx.stroke();
      ctx.globalAlpha = 1; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(airX + airW / 2, by - 2.5); ctx.lineTo(zoneX + 2, by - 2.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(airX + airW / 2, by + 2.5); ctx.lineTo(zoneX + 2, by + 2.5); ctx.stroke();
    }

    // Smooth airflow particles moving down (in) or up (out) inside the Trachea
    const dir = isExp ? -1 : 1;
    const speed = isExp ? 80 : 32;
    const offset = ((sim.animT * speed * dir) % 24 + 24) % 24;
    ctx.strokeStyle = airCol; ctx.lineWidth = 2;
    for (let yy = topY + 10 + offset; yy < tracheBot - 4; yy += 24) {
      ctx.beginPath();
      ctx.moveTo(airX - 4, yy - dir * 3.5); ctx.lineTo(airX, yy + dir * 3); ctx.lineTo(airX + 4, yy - dir * 3.5);
      ctx.stroke();
    }
    ctx.font = '600 9px sans-serif'; ctx.fillStyle = tc.muted; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText('Tráquea', airX, tracheBot + 9);
    ctx.fillText(`Raw ${p.raw}`, airX, tracheBot + 19);
    sim.hitZones.push({ x: 0, y: 0, w: zoneX, h: h - diaphH, msg: `Tráquea y Bronquios (Raw ${p.raw}): azul = aire entra y mantiene presión alta (${v.phigh}); ámbar = aire sale rápido en T-low (${v.tlow.toFixed(2)}s) y se frena al ${m.pctPef}% PEF.` });

    // 2. THREE CLEAR ANATOMICAL LUNG ZONES
    const dorsalCyclicClose = collapseRisk * (0.45 + 0.55 * relDropFrac);
    const dorsalOpenness = Math.max(0.12, Math.min(1.0, 1.0 - (m.collPct / 75) - dorsalCyclicClose * 0.45));
    const midOpenness = Math.max(0.35, Math.min(1.0, 1.0 - Math.max(0, m.collPct - 30) / 80 - dorsalCyclicClose * 0.15));

    const zones = [
      {
        idx: 0, name: '1. Zona Superior (Ventral)',
        tag: overFrac > 0.15 ? '⛔ SOBREDISTENDIDA (aplasta vaso)' : (m.pendelluft > 55 ? '↙ Cede aire a bases (Pendelluft)' : '✓ Abierta · Oxigena bien'),
        col: overFrac > 0.15 ? tc.warning : (m.pendelluft > 55 ? tc.warning : tc.success),
        openness: 1.0 + overFrac * 0.40 - relDropFrac * 0.18 + sim.spontWave * 0.08,
        capPinch: overFrac,
        oxygenates: overFrac < 0.42,
        vesselTxt: overFrac > 0.2 ? '⚠ Vaso aplastado → retiene CO₂ (Esp. muerto)' : 'Sangre entra azul → sale ROJA (con O₂) ✓',
        msg: overFrac > 0.15
          ? `Zona Superior SOBREDISTENDIDA: la presión infla de más el alvéolo y aplasta el vaso sanguíneo → sube Espacio Muerto (${Math.round(m.vdEff * 100)}%), sube PaCO₂, cae EtCO₂ y baja MAP (${Math.round(m.map)}).`
          : `Zona Superior abierta y oxigenando. ${m.pendelluft > 55 ? '⚠ Por esfuerzo Pmus alto está cediendo aire internamente hacia las bases (Pendelluft ' + m.pendelluft + ' mL).' : ''}`
      },
      {
        idx: 1, name: '2. Zona Media',
        tag: m.paco2 > 54 ? '⚠ Acumula CO₂ (pocas salidas)' : '✓ Intercambio O₂ / CO₂ normal',
        col: m.paco2 > 54 ? tc.warning : tc.success,
        openness: midOpenness - relDropFrac * 0.22 + sim.spontWave * 0.14,
        capPinch: Math.max(0, overFrac - 0.5) * 0.6,
        oxygenates: midOpenness >= 0.52,
        vesselTxt: m.paco2 > 54 ? `⚠ Retiene CO₂ (${Math.round(m.paco2)} mmHg)` : 'Sangre entra azul → sale ROJA (con O₂) ✓',
        msg: `Zona Media: oxigena bien, pero necesita liberaciones T-low suficientes para botar el CO₂ (PaCO₂ actual: ${Math.round(m.paco2)} mmHg).`
      },
      {
        idx: 2, name: '3. Bases del Pulmón (Dorsal)',
        tag: collapseRisk > 0.25 ? `✖ COLAPSA al soltar (${m.pctPef}% PEF)` : (dorsalOpenness < 0.55 ? `✖ CERRADAS · Shunt ${Math.round(m.effShunt)}%` : `✓ Abiertas · PEEPi ${m.peepi.toFixed(1)} las sostiene`),
        col: collapseRisk > 0.25 || dorsalOpenness < 0.55 ? tc.error : tc.success,
        openness: dorsalOpenness + sim.spontWave * 0.18,
        capPinch: 0,
        oxygenates: dorsalOpenness >= 0.54 && collapseRisk < 0.35,
        vesselTxt: (dorsalOpenness < 0.54 || collapseRisk >= 0.35) ? '✖ Alvéolo cerrado → sangre sigue AZUL sin O₂ (Shunt)' : 'Sangre entra azul → sale ROJA (con O₂) ✓',
        msg: (collapseRisk > 0.25 || dorsalOpenness < 0.55)
          ? `Bases CERRADAS: aquí la sangre venosa pasa de largo SIN oxigenarse (Shunt ${Math.round(m.effShunt)}%) y baja la SpO₂ (${m.spo2}%). Sube P-high o acorta T-low para abrirlas.`
          : `Bases ABIERTAS: el colchón PEEPi (${m.peepi.toFixed(1)}) mantiene estos alvéolos abiertos y oxigenando la sangre.`
      }
    ];

    zones.forEach((z, zi) => {
      const ry = topY + zi * (rowH + gap);
      const isHover = state.hoverZone === zi;
      drawRoundedRect(ctx, zoneX, ry, zoneW, rowH, 8);
      ctx.fillStyle = tc.card; ctx.fill();
      ctx.strokeStyle = isHover ? tc.primary : (z.capPinch > 0.2 ? tc.warning : ((zi === 2 && !z.oxygenates) ? tc.error : tc.border));
      ctx.lineWidth = isHover ? 2 : 1;
      ctx.stroke();
      sim.hitZones.push({ x: zoneX, y: ry, w: zoneW, h: rowH, zoneIdx: zi, msg: z.msg });

      // Zone header
      ctx.font = `700 ${Math.round(11 * fsc)}px sans-serif`; ctx.fillStyle = tc.fg; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText(z.name, zoneX + 9, ry + 5);
      ctx.font = `700 ${Math.round(10.5 * fsc)}px ui-monospace, monospace`; ctx.fillStyle = z.col; ctx.textAlign = 'right';
      ctx.fillText(z.tag, zoneX + zoneW - 9, ry + 5);

      // 3 Grapelike Alveolar Clusters connected by internal airway line!
      const clCount = 3;
      const clL = zoneX + 26, clR = zoneX + zoneW - 22;
      const alvY = ry + rowH * 0.48;
      const rBase = Math.min(rowH * 0.18, (clR - clL) / 14);
      const fillCol = z.openness < 0.48 ? tc.venous : (z.capPinch > 0.15 ? tc.warning : tc.primary);

      // Internal bronchiole trunk
      ctx.strokeStyle = tc.border; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(zoneX + 2, alvY); ctx.lineTo(clR - 18, alvY); ctx.stroke();

      for (let s = 0; s < clCount; s++) {
        const sx = clL + ((s + 0.5) / clCount) * (clR - clL);
        drawAlveolarCluster(ctx, sx, alvY, rBase, z.openness, z.capPinch > 0.15, z.col, fillCol, tc);
        // Tiny O2 transfer arrow dropping into the blood vessel when oxygenating!
        if (z.oxygenates) {
          const pulseY = (sim.animT * 14 + s * 5) % 8;
          ctx.fillStyle = tc.success; ctx.globalAlpha = 0.85;
          ctx.beginPath(); ctx.arc(sx, alvY + rBase * 1.1 + pulseY * 0.55, 1.8, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      // CLEAR BLOOD VESSEL (CAPILAR) DIRECTLY UNDERNEATH WITH TEXT LABEL
      const capY = ry + rowH - 13;
      const capL = zoneX + 10, capR = zoneX + zoneW - 10, capMid = (capL + capR) / 2;
      const normalHalf = 5.2, pinchHalf = Math.max(1.2, normalHalf * (1 - z.capPinch * 0.85));
      ctx.beginPath();
      ctx.moveTo(capL, capY - normalHalf); ctx.quadraticCurveTo(capMid, capY - pinchHalf, capR, capY - normalHalf);
      ctx.lineTo(capR, capY + normalHalf); ctx.quadraticCurveTo(capMid, capY + pinchHalf, capL, capY + normalHalf);
      ctx.closePath();
      const grad = ctx.createLinearGradient(capL, capY, capR, capY);
      grad.addColorStop(0, tc.venous); grad.addColorStop(0.45, tc.venous);
      grad.addColorStop(1, z.oxygenates ? tc.arterial : tc.venous);
      ctx.fillStyle = grad; ctx.globalAlpha = 0.34; ctx.fill();
      ctx.globalAlpha = 0.85; ctx.strokeStyle = z.capPinch > 0.2 ? tc.warning : tc.border; ctx.lineWidth = 1.1; ctx.stroke();
      ctx.globalAlpha = 1;

      const laneRbcs = sim.rbcs.filter(r => r.lane === zi);
      for (const rbc of laneRbcs) {
        const rx = capL + rbc.u * (capR - capL);
        const oxy = z.oxygenates && rbc.u > 0.45;
        ctx.beginPath(); ctx.arc(rx, capY, Math.max(2.1, 3.4 - z.capPinch * 1.4), 0, Math.PI * 2);
        ctx.fillStyle = oxy ? tc.arterial : tc.venous; ctx.fill();
      }

      // Crisp micro-caption explaining what the blood vessel is doing!
      ctx.font = `600 ${Math.round(9.5 * fsc)}px sans-serif`; ctx.fillStyle = z.oxygenates && z.capPinch < 0.2 ? tc.muted : z.col;
      ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
      ctx.fillText(z.vesselTxt, capR - 2, capY - normalHalf - 2);
    });

    // HIDDEN PENDELLUFT INTERNAL SLOSHING ARROWS (Ventral -> Dorsal) when Pmus is high
    if (m.pendelluft > 55) {
      const px = zoneX + zoneW - 36;
      const yStart = topY + rowH * 0.65, yEnd = topY + totalH - rowH * 0.45;
      const pulse = 0.55 + 0.45 * Math.sin(sim.animT * 7);
      ctx.save();
      ctx.strokeStyle = tc.warning; ctx.globalAlpha = pulse; ctx.lineWidth = 2.6; ctx.setLineDash([5, 3]);
      ctx.beginPath(); ctx.moveTo(px, yStart); ctx.lineTo(px, yEnd); ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(px - 5, yEnd - 7); ctx.lineTo(px, yEnd + 1); ctx.lineTo(px + 5, yEnd - 7); ctx.stroke();
      ctx.fillStyle = tc.warning; ctx.font = `700 ${Math.round(10.5 * fsc)}px ui-monospace, monospace`; ctx.textAlign = 'right';
      ctx.fillText(`⚡ PENDELLUFT ${m.pendelluft} mL`, px - 8, (yStart + yEnd) / 2);
      ctx.restore();
    }

    // LIVING DIAPHRAGM AT THE BOTTOM (CLEAN SEPARATION BETWEEN ARC AND CAPTION!)
    const dyBase = h - 22;
    const pull = v.pmus > 0 ? sim.spontWave * Math.min(8, v.pmus * 0.55) : 0;
    ctx.beginPath();
    ctx.moveTo(zoneX + 12, dyBase);
    ctx.quadraticCurveTo(zoneX + zoneW / 2, dyBase - 9 + pull, zoneX + zoneW - 12, dyBase);
    ctx.strokeStyle = v.pmus > 11 ? tc.error : (v.pmus > 0 ? tc.success : tc.muted);
    ctx.lineWidth = v.pmus > 0 ? 3.0 : 1.6;
    ctx.stroke();
    ctx.font = `600 ${Math.round(10.5 * fsc)}px ui-monospace, monospace`; ctx.fillStyle = v.pmus > 11 ? tc.error : tc.muted; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.fillText(v.pmus === 0 ? 'Diafragma pasivo (sin esfuerzo propio)' : (v.pmus > 11 ? `⚠ Diafragma muy fuerte (Pmus ${v.pmus} → Pendelluft)` : `Diafragma activo respirando sobre P-high (Pmus ${v.pmus} ✓)`), zoneX + zoneW / 2, h - 4);
    sim.hitZones.push({ x: zoneX, y: h - diaphH - 2, w: zoneW, h: diaphH + 2, msg: `Diafragma (Pmus ${v.pmus}): esfuerzo suave (4–7) ayuda al retorno venoso y airea bases; excesivo (>10) causa Pendelluft y lesión P-SILI.` });
  }

  function drawPleth() {
    const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-pleth'), 120, 22);
    const tc = getColors();
    ctx.clearRect(0, 0, w, h);
    const col = sim.m.spo2 < 88 ? tc.error : (sim.m.spo2 < 93 ? tc.warning : tc.success);
    const freq = (sim.m.hr / 60) * 2.2;
    const amp = Math.max(0.35, Math.min(1.0, sim.m.co / 5.2));
    ctx.beginPath(); ctx.strokeStyle = col; ctx.lineWidth = 1.7;
    for (let x = 0; x <= w; x += 2) {
      const ph = ((x / w) * 3.0 - sim.animT * freq) % 1;
      const p = ph < 0 ? ph + 1 : ph;
      const sig = Math.exp(-Math.pow((p - 0.22) / 0.09, 2)) + 0.35 * Math.exp(-Math.pow((p - 0.48) / 0.11, 2));
      const y = h - 3 - sig * amp * (h - 6);
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  /* =====================================================================
     MULTI-CURVE APRV WAVEFORMS (Paw/Palv, Flow+%PEF, Capnography, Vol, Pmus)
     ===================================================================== */
  function drawWaveforms() {
    const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-wave'), 580, 230);
    const tc = getColors();
    const m = sim.m, v = state.vent, p = state.pat, C = state.curves;
    ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);

    const tracks = [];
    if (C.paw) tracks.push('paw');
    if (C.flow) tracks.push('flow');
    if (C.capno) tracks.push('capno');
    if (C.vol) tracks.push('vol');
    if (C.pmus) tracks.push('pmus');
    if (!tracks.length) tracks.push('paw');

    const padL = 38, padR = 10, padT = 5, padB = 14, gap = tracks.length >= 4 ? 4 : 6;
    const plotW = w - padL - padR;
    const availH = h - padT - padB - gap * (tracks.length - 1);
    const weights = { paw: 1.15, flow: 1.05, capno: 0.92, vol: 0.85, pmus: 0.72 };
    const totalW = tracks.reduce((s, k) => s + weights[k], 0);
    const hs = tracks.map(k => availH * (weights[k] / totalW));

    const winSec = state.windowSec || 12;
    const hist = sim.history;
    const tEnd = hist.length ? hist[hist.length - 1].t : winSec;
    const tStart = tEnd - winSec;
    const mapX = t => padL + ((t - tStart) / winSec) * plotW;
    let s0 = 0; while (s0 < hist.length && hist[s0].t < tStart) s0++;
    const step = winSec >= 25 ? 4 : (winSec >= 16 ? 3 : 2);

    let yCursor = padT;

    tracks.forEach((tr, idx) => {
      const y0 = yCursor, ph = hs[idx], y1 = y0 + ph;
      yCursor = y1 + gap;
      ctx.strokeStyle = tc.border; ctx.lineWidth = 1; ctx.strokeRect(padL, y0, plotW, ph);

      if (tr === 'paw') {
        const pMax = Math.max(40, Math.ceil((v.phigh + 8) / 10) * 10);
        const mapP = val => y1 - (Math.max(0, Math.min(pMax, val)) / pMax) * ph;

        // Shaded PEEPi cushion
        const yPeepi = mapP(m.peepi);
        ctx.fillStyle = m.peepi < 10 ? tc.error : tc.primary; ctx.globalAlpha = 0.09;
        ctx.fillRect(padL, yPeepi, plotW, y1 - yPeepi); ctx.globalAlpha = 1;
        ctx.strokeStyle = m.peepi < 10 ? tc.error : tc.primary; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(padL, yPeepi); ctx.lineTo(padL + plotW, yPeepi); ctx.stroke(); ctx.setLineDash([]);

        ctx.font = '9.5px ui-monospace, monospace'; ctx.fillStyle = tc.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        [0, 20, pMax].forEach(tk => {
          const yy = mapP(tk);
          ctx.strokeStyle = tc.border; ctx.globalAlpha = 0.22;
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + plotW, yy); ctx.stroke();
          ctx.globalAlpha = 1; ctx.fillText(tk, padL - 4, yy);
        });
        ctx.font = '600 10px sans-serif'; ctx.fillStyle = tc.fg; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText(`Presión (cmH₂O) · P-high ${v.phigh} · PEEPi ${m.peepi.toFixed(1)}${C.palv ? ' · Palv ---' : ''}`, padL + 6, y0 + 2);

        if (s0 < hist.length) {
          if (C.palv) {
            ctx.beginPath(); ctx.strokeStyle = tc.muted; ctx.setLineDash([3, 2]); ctx.lineWidth = 1.25;
            for (let i = s0; i < hist.length; i += step) { const x = mapX(hist[i].t), y = mapP(hist[i].palv); i === s0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
            ctx.stroke(); ctx.setLineDash([]);
          }
          ctx.beginPath(); ctx.strokeStyle = tc.c1; ctx.lineWidth = 2.0;
          for (let i = s0; i < hist.length; i += step) { const x = mapX(hist[i].t), y = mapP(hist[i].paw); i === s0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }
      } else if (tr === 'flow') {
        const fMax = Math.max(95, Math.ceil((m.pefLmin + 15) / 20) * 20);
        const mapF = val => y1 - ((Math.max(-fMax, Math.min(fMax * 0.65, val)) + fMax) / (fMax * 1.65)) * ph;

        // Green 50–75% PEF TCAV target zone
        const y75 = mapF(-m.pefLmin * 0.75), y50 = mapF(-m.pefLmin * 0.50);
        ctx.fillStyle = tc.success; ctx.globalAlpha = 0.13; ctx.fillRect(padL, y50, plotW, y75 - y50); ctx.globalAlpha = 1;
        ctx.strokeStyle = tc.success; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(padL, y75); ctx.lineTo(padL + plotW, y75); ctx.stroke(); ctx.setLineDash([]);

        ctx.font = '9.5px ui-monospace, monospace'; ctx.fillStyle = tc.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        [-Math.round(m.pefLmin), 0, 50].forEach(tk => {
          const yy = mapF(tk);
          ctx.strokeStyle = tk === 0 ? tc.muted : tc.border; ctx.globalAlpha = tk === 0 ? 0.55 : 0.22;
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + plotW, yy); ctx.stroke();
          ctx.globalAlpha = 1; ctx.fillText(tk, padL - 4, yy);
        });
        const pefOk = m.pctPef >= 50 && m.pctPef <= 78;
        ctx.font = '600 10px sans-serif'; ctx.fillStyle = pefOk ? tc.success : (m.pctPef < 50 ? tc.error : tc.warning); ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText(`Flujo (L/min) · Corte: ${m.pctPef}% PEF ${pefOk ? '✓ (50–75% TCAV)' : (m.pctPef < 50 ? '⚠ Colapso' : '⚠ Corto')}`, padL + 6, y0 + 2);

        if (s0 < hist.length) {
          ctx.beginPath(); ctx.strokeStyle = tc.c2; ctx.lineWidth = 1.9;
          for (let i = s0; i < hist.length; i += step) { const x = mapX(hist[i].t), y = mapF(hist[i].flow); i === s0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }
      } else if (tr === 'capno') {
        const cMax = Math.max(50, Math.ceil(((m.etco2 || 40) + 12) / 10) * 10);
        const mapC = val => y1 - (Math.max(0, Math.min(cMax, val)) / cMax) * ph;

        ctx.font = '9.5px ui-monospace, monospace'; ctx.fillStyle = tc.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        [0, Math.round(cMax / 2), cMax].forEach(tk => {
          const yy = mapC(tk);
          ctx.strokeStyle = tc.border; ctx.globalAlpha = 0.22;
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + plotW, yy); ctx.stroke();
          ctx.globalAlpha = 1; ctx.fillText(tk, padL - 4, yy);
        });
        const shark = p.raw >= 16;
        const gradHi = (m.co2Grad || 0) >= 12;
        ctx.font = '600 10px sans-serif'; ctx.fillStyle = gradHi ? tc.warning : tc.fg; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText(`Capnografía (mmHg) · EtCO₂ ${Math.round(m.etco2 || 0)} · Δ ${Math.round(m.co2Grad || 0)}${shark ? ' · Aleta tiburón' : ''}`, padL + 6, y0 + 2);

        if (s0 < hist.length) {
          ctx.beginPath();
          ctx.moveTo(mapX(hist[s0].t), y1);
          for (let i = s0; i < hist.length; i += step) ctx.lineTo(mapX(hist[i].t), mapC(hist[i].capno || 0));
          ctx.lineTo(mapX(hist[hist.length - 1].t), y1);
          ctx.closePath();
          ctx.fillStyle = tc.fg; ctx.globalAlpha = 0.11; ctx.fill(); ctx.globalAlpha = 1;

          ctx.beginPath(); ctx.strokeStyle = tc.fg; ctx.lineWidth = 1.85;
          for (let i = s0; i < hist.length; i += step) { const x = mapX(hist[i].t), y = mapC(hist[i].capno || 0); i === s0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }
      } else if (tr === 'vol') {
        const vMax = Math.max(900, Math.ceil(((m.cEff * v.phigh) + 200) / 200) * 200);
        const mapV = val => y1 - (Math.max(0, Math.min(vMax, val)) / vMax) * ph;

        ctx.font = '9.5px ui-monospace, monospace'; ctx.fillStyle = tc.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        [0, Math.round(vMax / 2), vMax].forEach(tk => {
          const yy = mapV(tk);
          ctx.strokeStyle = tc.border; ctx.globalAlpha = 0.22;
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + plotW, yy); ctx.stroke();
          ctx.globalAlpha = 1; ctx.fillText(tk, padL - 4, yy);
        });
        ctx.font = '600 10px sans-serif'; ctx.fillStyle = tc.c5; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText(`Volumen Pulmonar (mL) · Vrel ${Math.round(m.vrel)} mL`, padL + 6, y0 + 2);

        if (s0 < hist.length) {
          ctx.beginPath(); ctx.strokeStyle = tc.c5; ctx.lineWidth = 1.9;
          for (let i = s0; i < hist.length; i += step) { const x = mapX(hist[i].t), y = mapV(hist[i].vol || 0); i === s0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }
      } else if (tr === 'pmus') {
        const pmMin = -20, pmMax = 2;
        const mapM = val => y1 - ((Math.max(pmMin, Math.min(pmMax, val)) - pmMin) / (pmMax - pmMin)) * ph;

        ctx.font = '9.5px ui-monospace, monospace'; ctx.fillStyle = tc.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        [-15, 0].forEach(tk => {
          const yy = mapM(tk);
          ctx.strokeStyle = tk === 0 ? tc.muted : tc.border; ctx.globalAlpha = tk === 0 ? 0.5 : 0.22;
          ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + plotW, yy); ctx.stroke();
          ctx.globalAlpha = 1; ctx.fillText(tk, padL - 4, yy);
        });
        ctx.font = '600 10px sans-serif'; ctx.fillStyle = '#d946ef'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillText(`Pmus (Esfuerzo Diafragma cmH₂O) · ${v.pmus > 0 ? `-${v.pmus} cmH₂O` : 'Pasivo (0)'}`, padL + 6, y0 + 2);

        if (s0 < hist.length) {
          ctx.beginPath(); ctx.strokeStyle = '#d946ef'; ctx.lineWidth = 1.85;
          for (let i = s0; i < hist.length; i += step) { const x = mapX(hist[i].t), y = mapM(hist[i].pmus || 0); i === s0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }
      }
    });

    const tickStep = winSec >= 25 ? 5 : (winSec >= 16 ? 3 : 2);
    ctx.font = '9.5px ui-monospace, monospace'; ctx.fillStyle = tc.muted; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    for (let s = 0; s <= winSec; s += tickStep) ctx.fillText(`-${winSec - s}s`, padL + (s / winSec) * plotW, h - 11);
  }

  /* =====================================================================
     LIVE TREND <-> T-LOW %PEF MAP
     ===================================================================== */
  function drawRightChart() {
    const { ctx, w, h } = sizeCanvas(document.getElementById('canvas-right-chart'), 260, 120);
    const tc = getColors();
    ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);
    const padL = 28, padR = 26, padT = 8, padB = 16, pw = w - padL - padR, ph = h - padT - padB;

    if (state.rightTab === 'trend') {
      const mapPct = s => padT + ph - ((Math.max(20, Math.min(100, s)) - 20) / 80) * ph;
      const mapCo2 = c => padT + ph - ((Math.max(20, Math.min(120, c)) - 20) / 100) * ph;
      ctx.strokeStyle = tc.border; ctx.strokeRect(padL, padT, pw, ph);
      ctx.font = '9px ui-monospace, monospace'; ctx.textBaseline = 'middle';
      ctx.fillStyle = tc.success; ctx.textAlign = 'right';
      [40, 70, 100].forEach(tk => {
        const y = mapPct(tk);
        ctx.strokeStyle = tc.border; ctx.globalAlpha = 0.22; ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + pw, y); ctx.stroke();
        ctx.globalAlpha = 1; ctx.fillText(tk, padL - 3, y);
      });
      ctx.fillStyle = tc.warning; ctx.textAlign = 'left';
      [30, 60, 100].forEach(tk => ctx.fillText(tk, padL + pw + 3, mapCo2(tk)));

      const tr = sim.trend;
      if (tr.length > 1) {
        const mapX = i => padL + (i / Math.max(1, tr.length - 1)) * pw;
        ctx.beginPath(); ctx.strokeStyle = tc.primary; ctx.setLineDash([3, 2]); ctx.lineWidth = 1.5;
        tr.forEach((pt, i) => i === 0 ? ctx.moveTo(mapX(i), mapPct(pt.pctPef)) : ctx.lineTo(mapX(i), mapPct(pt.pctPef)));
        ctx.stroke(); ctx.setLineDash([]);

        ctx.beginPath(); ctx.strokeStyle = tc.warning; ctx.lineWidth = 2.0;
        tr.forEach((pt, i) => i === 0 ? ctx.moveTo(mapX(i), mapCo2(pt.paco2)) : ctx.lineTo(mapX(i), mapCo2(pt.paco2)));
        ctx.stroke();

        ctx.beginPath(); ctx.strokeStyle = tc.success; ctx.lineWidth = 2.3;
        tr.forEach((pt, i) => i === 0 ? ctx.moveTo(mapX(i), mapPct(pt.spo2)) : ctx.lineTo(mapX(i), mapPct(pt.spo2)));
        ctx.stroke();

        const last = tr[tr.length - 1], lx = mapX(tr.length - 1);
        ctx.beginPath(); ctx.arc(lx, mapPct(last.spo2), 3.5, 0, Math.PI * 2); ctx.fillStyle = tc.success; ctx.fill();
        ctx.beginPath(); ctx.arc(lx, mapCo2(last.paco2), 3.5, 0, Math.PI * 2); ctx.fillStyle = tc.warning; ctx.fill();
      }
      ctx.font = '9px sans-serif'; ctx.fillStyle = tc.muted; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText('Tendencia en vivo →', padL + pw / 2, padT + ph + 3);
    } else {
      // T-low (0.15..1.40s) -> %PEF & SpO2 map with shaded 50..75% TCAV zone!
      const mapX = tl => padL + ((tl - 0.15) / 1.25) * pw;
      const mapY = pct => padT + ph - (Math.max(0, Math.min(100, pct)) / 100) * ph;
      ctx.fillStyle = tc.success; ctx.globalAlpha = 0.14;
      ctx.fillRect(padL, mapY(75), pw, mapY(50) - mapY(75)); ctx.globalAlpha = 1;

      ctx.strokeStyle = tc.border; ctx.strokeRect(padL, padT, pw, ph);
      ctx.font = '9px ui-monospace, monospace'; ctx.fillStyle = tc.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      [25, 50, 75, 100].forEach(tk => ctx.fillText(tk, padL - 3, mapY(tk)));
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      [0.2, 0.5, 0.8, 1.1, 1.4].forEach(tk => ctx.fillText(`${tk}s`, mapX(tk), padT + ph + 3));

      const pts = [];
      for (let tl = 0.15; tl <= 1.401; tl += 0.05) pts.push({ tl, ...evaluateAprv({ ...state.vent, tlow: tl }, state.pat) });
      ctx.beginPath(); ctx.strokeStyle = tc.primary; ctx.lineWidth = 2.0;
      pts.forEach((pt, i) => i === 0 ? ctx.moveTo(mapX(pt.tl), mapY(pt.pctPef)) : ctx.lineTo(mapX(pt.tl), mapY(pt.pctPef)));
      ctx.stroke();
      ctx.beginPath(); ctx.strokeStyle = tc.success; ctx.lineWidth = 2.0;
      pts.forEach((pt, i) => i === 0 ? ctx.moveTo(mapX(pt.tl), mapY(pt.spo2)) : ctx.lineTo(mapX(pt.tl), mapY(pt.spo2)));
      ctx.stroke();

      const cx = mapX(state.vent.tlow);
      ctx.beginPath(); ctx.arc(cx, mapY(sim.m.pctPef), 4.5, 0, Math.PI * 2); ctx.fillStyle = tc.primary; ctx.fill(); ctx.strokeStyle = tc.fg; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, mapY(sim.m.spo2), 4, 0, Math.PI * 2); ctx.fillStyle = tc.success; ctx.fill(); ctx.stroke();
    }
  }

  function applyLevel(lvl) {
    state.level = lvl;
    [1, 2, 3].forEach(n => document.getElementById(`lvl-${n}`).dataset.active = (n === lvl) ? 'true' : 'false');
    const isBasic = lvl === 1;
    document.getElementById('lbl-phigh').textContent = isBasic ? 'Presión Alta' : 'P-high';
    document.getElementById('sub-phigh').textContent = isBasic ? '(P-high cmH₂O)' : 'Presión alta';
    document.getElementById('lbl-tlow').textContent = isBasic ? 'Tiempo Soltar' : 'T-low';
    document.getElementById('sub-tlow').textContent = isBasic ? '(T-low · frena colapso)' : 'Freno colapso (s)';
    document.getElementById('lbl-thigh').textContent = isBasic ? 'Tiempo Inflado' : 'T-high';
    document.getElementById('sub-thigh').textContent = isBasic ? '(T-high s)' : 'Tiempo inflado (s)';
    document.getElementById('lbl-plow').textContent = isBasic ? 'Presión Baja' : 'P-low';
    document.getElementById('box-extra').classList.toggle('hidden', isBasic);
    document.getElementById('wrap-pl').classList.toggle('hidden', lvl < 3);
    document.getElementById('wrap-pend').classList.toggle('hidden', lvl < 3);
  }

  function setDelta(id, diff, unit, goodWhenPositive) {
    const el = document.getElementById(id); if (!el) return;
    if (Math.abs(diff) < 1) { el.textContent = 'basal'; el.style.color = 'var(--muted-foreground)'; return; }
    const sign = diff > 0 ? '+' : '', arrow = diff > 0 ? '↑' : '↓';
    el.textContent = `${sign}${Math.round(diff)}${unit} ${arrow}`;
    const isGood = goodWhenPositive ? diff > 0 : diff < 0;
    el.style.color = isGood ? 'var(--success)' : 'var(--error)';
  }

  function updateUI() {
    const m = sim.m, v = state.vent, p = state.pat, b = state.baseline;
    const setCol = (id, txt, lvl) => {
      const el = document.getElementById(id); if (!el) return;
      el.textContent = txt;
      el.style.color = lvl === 'err' ? 'var(--error)' : (lvl === 'warn' ? 'var(--warning)' : (lvl === 'ok' ? 'var(--success)' : 'var(--foreground)'));
    };

    const spo2Lvl = m.spo2 < 88 ? 'err' : (m.spo2 < 93 ? 'warn' : 'ok');
    setCol('m-spo2', `${m.spo2}%`, spo2Lvl);
    document.getElementById('card-spo2').style.borderColor = spo2Lvl === 'err' ? 'var(--error)' : (spo2Lvl === 'ok' ? 'var(--success)' : 'var(--card-border)');
    document.getElementById('m-pf').textContent = `P/F ${Math.round(m.pf)}`;
    setDelta('delta-spo2', m.spo2 - b.spo2, '%', true);

    const co2Lvl = m.paco2 > 52 ? 'err' : (m.paco2 > 46 || m.paco2 < 32 ? 'warn' : 'ok');
    setCol('m-paco2', `${Math.round(m.paco2)}`, co2Lvl);
    document.getElementById('card-co2').style.borderColor = co2Lvl === 'err' ? 'var(--error)' : 'var(--card-border)';
    document.getElementById('m-ph').textContent = `pH ${m.ph.toFixed(2)}`;
    setDelta('delta-co2', Math.round(m.paco2) - b.paco2, '', false);
    const etco2Val = Math.round(m.etco2 || 0);
    const gradVal = Math.round(m.co2Grad || 0);
    const gradLvl = gradVal >= 15 ? 'err' : (gradVal >= 10 ? 'warn' : 'ok');
    document.getElementById('m-etco2').textContent = `${etco2Val}`;
    setCol('m-co2-grad', `Δ ${gradVal}`, gradLvl);
    document.getElementById('m-mv-mini').textContent = `MV ${m.mvTot.toFixed(1)}`;

    // Live Color-Alert Gasometry Pills (xLung-style)
    const pAO2Now = Math.max(12, (v.fio2 / 100) * 713 - m.paco2 / 0.8);
    const aaNow = Math.max(0, pAO2Now - m.pao2);
    const hco3Now = 0.0301 * m.paco2 * Math.pow(10, m.ph - 6.1);
    const beNow = hco3Now - 24.4 + 14.8 * (m.ph - 7.40);
    const gasColorMode = document.getElementById('sel-gas-color')?.value || 'color';
    const setGasPill = (id, txt, lvl) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = txt;
      el.className = 'gas-pill ' + (gasColorMode === 'plain' ? 'gas-plain' : (lvl === 'err' ? 'gas-err' : (lvl === 'warn' ? 'gas-warn' : 'gas-ok')));
    };
    setGasPill('gl-ph', m.ph.toFixed(2), (m.ph < 7.25 || m.ph > 7.55) ? 'err' : ((m.ph < 7.35 || m.ph > 7.45) ? 'warn' : 'ok'));
    setGasPill('gl-paco2', `${Math.round(m.paco2)}`, (m.paco2 < 25 || m.paco2 > 55) ? 'err' : ((m.paco2 < 35 || m.paco2 > 45) ? 'warn' : 'ok'));
    setGasPill('gl-hco3', `${Math.round(hco3Now)}`, (hco3Now < 18 || hco3Now > 30) ? 'err' : ((hco3Now < 22 || hco3Now > 26) ? 'warn' : 'ok'));
    setGasPill('gl-be', `${Math.round(beNow) > 0 ? '+' : ''}${Math.round(beNow)}`, Math.abs(beNow) > 6 ? 'err' : (Math.abs(beNow) > 2 ? 'warn' : 'ok'));
    setGasPill('gl-pao2-alv', `${Math.round(pAO2Now)}`, pAO2Now < 60 ? 'err' : (pAO2Now < 90 ? 'warn' : 'ok'));
    setGasPill('gl-pao2', `${Math.round(m.pao2)}`, m.pao2 < 60 ? 'err' : ((m.pao2 < 75 || m.pao2 > 130) ? 'warn' : 'ok'));
    setGasPill('gl-aa', `${Math.round(aaNow)}`, aaNow > 60 ? 'err' : (aaNow > 20 ? 'warn' : 'ok'));
    setGasPill('gl-sao2', `${Math.round(m.spo2)}`, m.spo2 < 88 ? 'err' : (m.spo2 < 92 ? 'warn' : 'ok'));

    // %PEF gauge
    const pefLvl = (m.pctPef >= 50 && m.pctPef <= 78) ? 'ok' : (m.pctPef < 50 ? 'err' : 'warn');
    setCol('m-pef', `${m.pctPef}%`, pefLvl);
    setCol('pef-mini-badge', `${m.pctPef}% PEF`, pefLvl);
    document.getElementById('bar-pef').style.width = `${Math.min(100, m.pctPef)}%`;
    document.getElementById('bar-pef').style.background = pefLvl === 'ok' ? 'var(--success)' : (pefLvl === 'err' ? 'var(--error)' : 'var(--warning)');
    setCol('pef-zone-txt', pefLvl === 'ok' ? 'Meta TCAV ✓' : (m.pctPef < 50 ? 'Colapso!' : 'T-low corto'), pefLvl);

    const shuntR = Math.round(m.effShunt), vdPct = Math.round(m.vdEff * 100);
    setCol('m-shunt', `${shuntR}%`, shuntR > 28 ? 'err' : (shuntR > 16 ? 'warn' : 'ok'));
    document.getElementById('bar-shunt').style.width = `${Math.min(100, shuntR * 1.5)}%`;
    document.getElementById('bar-shunt').style.background = shuntR > 28 ? 'var(--error)' : (shuntR > 16 ? 'var(--warning)' : 'var(--success)');
    setCol('m-vd', `${vdPct}%`, vdPct >= 52 ? 'err' : (vdPct >= 43 ? 'warn' : 'ok'));
    document.getElementById('bar-vd').style.width = `${Math.min(100, vdPct)}%`;
    document.getElementById('bar-vd').style.background = vdPct >= 52 ? 'var(--error)' : (vdPct >= 43 ? 'var(--warning)' : 'var(--success)');

    document.getElementById('m-peepi').textContent = m.peepi.toFixed(1);
    document.getElementById('m-mpaw').textContent = m.mpaw.toFixed(1);
    setCol('m-vrel', `${Math.round(m.vrel)}`, m.vrelKg > 8.0 ? 'err' : 'fg');
    const vrelKgEl = document.getElementById('m-vrel-kg');
    if (vrelKgEl) {
      vrelKgEl.textContent = `(${m.vrelKg.toFixed(1)}/kg)`;
      vrelKgEl.style.color = m.vrelKg > 8.0 ? 'var(--error)' : 'var(--muted-foreground)';
    }
    const ptpLvl = m.pl > 30 ? 'err' : (m.pl < 15 ? 'warn' : 'ok');
    setCol('m-pl', `${m.pl.toFixed(1)}`, ptpLvl);
    setCol('m-ptp-card', `${m.pl.toFixed(1)}`, ptpLvl);
    setCol('m-pend', `${m.pendelluft}`, m.pendelluft > 55 ? 'err' : 'fg');
    setCol('m-map', `${Math.round(m.map)}`, m.map < 65 ? 'err' : (m.map < 72 ? 'warn' : 'ok'));
    setCol('m-co', `${m.co.toFixed(1)}`, m.co < 3.4 ? 'err' : (m.co < 4.2 ? 'warn' : 'ok'));
    setCol('m-do2', `${m.do2}`, m.do2 < 650 ? 'err' : (m.do2 < 780 ? 'warn' : 'ok'));
    const rvTxt = m.rvStatus === 'cor_pulmonale' ? '⛔ Septo D' : (m.rvStatus === 'strain' ? '⚠ Carga' : 'Normal ✓');
    setCol('m-rv', rvTxt, m.rvStatus === 'cor_pulmonale' ? 'err' : (m.rvStatus === 'strain' ? 'warn' : 'ok'));
    document.getElementById('m-tau').textContent = `${m.tauExp.toFixed(2)}s`;
    setCol('m-mp', `${Math.round(m.mp)}`, m.mp > 20 ? 'err' : 'fg');
    document.getElementById('m-rr-rel').textContent = m.rrRel.toFixed(1);
    document.getElementById('m-th-pct').textContent = `${Math.round(m.thFrac * 100)}%`;

    // Live phase pill on living lung
    const pp = document.getElementById('phase-pill');
    if (sim.inRelease) {
      pp.textContent = `SOLTADA BREVE · T-low (${v.tlow.toFixed(2)}s)`;
      pp.style.color = 'var(--warning)'; pp.style.borderColor = 'var(--warning)';
    } else {
      pp.textContent = `INFLADO · T-high (${v.thigh.toFixed(1)}s)`;
      pp.style.color = 'var(--primary)'; pp.style.borderColor = 'var(--primary)';
    }

    // Alarm banner
    const alarms = [];
    if (m.rvStatus === 'cor_pulmonale') alarms.push(`COR PULMONALE (VD)`);
    if (m.pl > 32 || m.pendelluft > 55) alarms.push(`P-SILI (Ptp ${m.pl.toFixed(0)})`);
    if (m.pctPef < 48) alarms.push(`COLAPSO (${m.pctPef}% PEF)`);
    const do2R = Math.round(m.do2);
    if (m.do2 < 650) alarms.push(`DO₂ BAJO (${do2R})`);
    if (m.overdistCm > 1.2) alarms.push(`SOBREDIST. ZONA 1`);
    if (m.paco2 > 54) alarms.push(`CO₂ ${Math.round(m.paco2)}`);
    if (m.map < 65) alarms.push(`MAP ${Math.round(m.map)}`);
    const ab = document.getElementById('alarm-banner');
    if (alarms.length) { ab.textContent = `⚠ ${alarms.slice(0, 2).join(' · ')}`; ab.style.borderColor = 'var(--error)'; ab.style.color = 'var(--error)'; }
    else if (v.phigh <= 14 && v.thigh >= 12) { ab.textContent = '✓ Listo para CPAP (Destete)'; ab.style.borderColor = 'var(--primary)'; ab.style.color = 'var(--primary)'; }
    else { ab.textContent = '✓ TCAV™ Protegido'; ab.style.borderColor = 'var(--success)'; ab.style.color = 'var(--success)'; }

    // Plain-Spanish live clinical verdict (integrated with UCI manual pearls!)
    const pt = document.getElementById('phys-title'), pd = document.getElementById('phys-desc'), vc = document.getElementById('verdict-card');
    if (p.isCopd && m.peepi > 11) {
      pt.textContent = '⛔ Contraindicado en EPOC: Atrapamiento y Cor Pulmonale'; pt.style.color = 'var(--error)'; vc.style.borderColor = 'var(--error)';
      pd.textContent = `En EPOC τ es enorme (${m.tauExp.toFixed(2)}s): APRV atrapa PEEPi (${m.peepi.toFixed(1)}), sobrecarga el VD (${rvTxt}), hunde DO₂ (${do2R} mL/m) y retiene CO₂ (${Math.round(m.paco2)}). Salir de APRV.`;
    } else if (!p.recruitable && m.overdistCm > 1.2) {
      pt.textContent = '⛔ SDRA Focal No Reclutable · Sobrecarga VD (Septo D)'; pt.style.color = 'var(--error)'; vc.style.borderColor = 'var(--error)';
      pd.textContent = `El lóbulo consolidado NO abre con P-high (${v.phigh}): sobredistiende pulmón sano (VD/VT ${vdPct}%), cae DO₂ a ${do2R} mL/m y sobrecarga el VD (${rvTxt}). Conducta: salir de APRV a VMI protectora.`;
    } else if (m.pl > 32 || m.pendelluft > 55) {
      pt.textContent = `⛔ Riesgo P-SILI Inminente (Ptp ${m.pl.toFixed(1)} cmH₂O)`; pt.style.color = 'var(--error)'; vc.style.borderColor = 'var(--error)';
      pd.textContent = `Esfuerzo violento (Pmus ${v.pmus}, P0.1 ~${m.p01}) sumado a P-high (${v.phigh}) dispara Ptp a ${m.pl.toFixed(1)} cmH₂O y Pendelluft (${Math.round(m.pendelluft)} mL). Controla fiebre/acidosis y titula analgosedación (Pmus 4–6).`;
    } else if ((p.pia ?? 6) >= 15 && m.pl < 17) {
      pt.textContent = `⚠ PIA Alta (${p.pia} mmHg · Ppl +${m.pplBasal.toFixed(0)}): Ptp Baja (${m.pl.toFixed(1)} cmH₂O)`; pt.style.color = 'var(--warning)'; vc.style.borderColor = 'var(--warning)';
      const tlowHint = m.pctPef < 55 ? ` Además acorta T-low (~0.35s) porque el abdomen rígido aceleró el corte a ${m.pctPef}% PEF.` : '';
      pd.textContent = `Aunque P-high marca ${v.phigh}, el abdomen absorbe +${m.pplBasal.toFixed(0)} cmH₂O → la Ptp real es solo ${m.pl.toFixed(1)} cmH₂O y las bases quedan sub-reclutadas (Shunt ${shuntR}%). Tolera subir P-high (30–32) guiado por Ptp.${tlowHint}`;
    } else if (m.pctPef < 48) {
      pt.textContent = `⛔ T-low Muy Largo (${v.tlow.toFixed(2)}s → ${m.pctPef}% PEF)`; pt.style.color = 'var(--error)'; vc.style.borderColor = 'var(--error)';
      pd.textContent = `Al soltar demasiado cae PEEPi (${m.peepi.toFixed(1)}), las bases colapsan en cada ciclo (atelectrauma), Vrel sube a ${Math.round(m.vrel)} mL (${m.vrelKg.toFixed(1)}/kg) y Shunt empeora (${shuntR}%). Acorta T-low al 75% PEF.`;
    } else if (m.do2 < 680 && m.spo2 >= 92) {
      pt.textContent = `⛔ Sesgo de PaO₂ Cosmética (SpO₂ ${Math.round(m.spo2)}% pero DO₂ ${do2R})`; pt.style.color = 'var(--error)'; vc.style.borderColor = 'var(--error)';
      pd.textContent = `La SpO₂ parece bonita (${Math.round(m.spo2)}%), pero P-high (${v.phigh}) desplomó el CO (${m.co.toFixed(1)} L/m) y el transporte real de O₂ (DO₂ ${do2R} mL/m). Optimiza volemia o baja P-high.`;
    } else if (m.overdistCm > 1.2) {
      pt.textContent = `⛔ Sobredistensión Ventral (Zona 1)`; pt.style.color = 'var(--error)'; vc.style.borderColor = 'var(--error)';
      pd.textContent = `P-high (${v.phigh}) aplasta capilares ventrales → sube VD/VT (${vdPct}%), sube PaCO₂ (${Math.round(m.paco2)}), cae EtCO₂ (${etco2Val}) y cae DO₂ (${do2R}). Baja P-high.`;
    } else if (v.plow > 2) {
      pt.textContent = `⚠ Trampa del "Miedo al Cero" (P-low ${v.plow} cmH₂O)`; pt.style.color = 'var(--warning)'; vc.style.borderColor = 'var(--warning)';
      pd.textContent = `Subir P-low a ${v.plow} frena el PEF (${Math.round(m.pefLmin)} L/m) y baja el lavado de CO₂ (Vrel ${Math.round(m.vrel)} mL). En TCAV™ mantén P-low en 0 y controla el colapso solo con T-low.`;
    } else if (v.phigh <= 14 && v.thigh >= 12) {
      pt.textContent = `✓ Meta Drop & Stretch Cumplida → Pasar a CPAP`; pt.style.color = 'var(--primary)'; vc.style.borderColor = 'var(--primary)';
      pd.textContent = `Con P-high ${v.phigh} cmH₂O y T-high ${v.thigh.toFixed(1)}s, el paciente ya asume su ventilación sobre CPAP virtual. Transicionar a CPAP 8–10 cmH₂O para prueba de extubación.`;
    } else if (m.paco2 > 54) {
      pt.textContent = `⚠ Retención de CO₂ (${Math.round(m.paco2)} mmHg · pH ${m.ph.toFixed(2)})`; pt.style.color = 'var(--warning)'; vc.style.borderColor = 'var(--warning)';
      pd.textContent = `Pocas liberaciones (${m.rrRel.toFixed(1)}/min). Conducta fisiológica: acorta T-high (−0.5s) o permite esfuerzo suave (Pmus 4–6) — jamás alargues T-low a flujo 0.`;
    } else {
      pt.textContent = `✓ TCAV™ Óptimo (${m.pctPef}% PEF · Ptp ${m.pl.toFixed(1)} · DO₂ ${do2R})`; pt.style.color = 'var(--success)'; vc.style.borderColor = 'var(--success)';
      pd.textContent = `Pulmón abierto y estable (Shunt ${shuntR}%, VD ${rvTxt}, Vrel ${m.vrelKg.toFixed(1)} mL/kg). Prueba ⬇ Drop & Stretch o compara Pac. A (P-SILI) vs Pac. B (PIA 22).`;
    }
  }

  function syncControls() {
    const v = state.vent, p = state.pat;
    const set = (id, vid, val, fmt = x => x) => { document.getElementById(id).value = val; document.getElementById(vid).textContent = fmt(val); };
    set('c-phigh', 'vc-phigh', v.phigh);
    set('c-tlow', 'vc-tlow', v.tlow, x => Number(x).toFixed(2));
    set('c-thigh', 'vc-thigh', v.thigh, x => Number(x).toFixed(1));
    set('c-plow', 'vc-plow', v.plow);
    set('c-pmus', 'vc-pmus', v.pmus);
    set('c-fio2', 'vc-fio2', v.fio2);

    document.getElementById('p-pia').value = p.pia ?? 6; document.getElementById('v-pia').textContent = p.pia ?? 6;
    const isRecr = p.recruitable !== false;
    const rLbl = document.getElementById('v-recr-lbl');
    if (rLbl) { rLbl.textContent = isRecr ? 'Difuso ✓' : 'Focal ⛔'; rLbl.style.color = isRecr ? 'var(--success)' : 'var(--error)'; }
    document.getElementById('btn-recr-yes').dataset.active = isRecr ? 'true' : 'false';
    document.getElementById('btn-recr-no').dataset.active = isRecr ? 'false' : 'true';
    document.getElementById('p-cst').value = p.cst; document.getElementById('v-cst').textContent = p.cst;
    document.getElementById('p-raw').value = p.raw; document.getElementById('v-raw').textContent = p.raw;
    document.getElementById('p-shunt').value = p.baseShunt; document.getElementById('v-shunt').textContent = p.baseShunt;
    document.getElementById('p-thresh').value = p.overdistThresh; document.getElementById('v-thresh').textContent = p.overdistThresh;

    document.querySelectorAll('[data-qphigh]').forEach(b => b.dataset.active = (Number(b.dataset.qphigh) === v.phigh) ? 'true' : 'false');
    document.querySelectorAll('[data-qtlow]').forEach(b => b.dataset.active = (Math.abs(Number(b.dataset.qtlow) - v.tlow) < 0.01) ? 'true' : 'false');
    document.querySelectorAll('[data-qthigh]').forEach(b => b.dataset.active = (Math.abs(Number(b.dataset.qthigh) - v.thigh) < 0.05) ? 'true' : 'false');
    document.querySelectorAll('[data-qplow]').forEach(b => b.dataset.active = (Number(b.dataset.qplow) === v.plow) ? 'true' : 'false');
    document.querySelectorAll('[data-qpmus]').forEach(b => b.dataset.active = (Number(b.dataset.qpmus) === v.pmus) ? 'true' : 'false');
    document.querySelectorAll('[data-case]').forEach(b => b.dataset.active = (b.dataset.case === state.activeCase) ? 'true' : 'false');
  }

  function renderLiveFeed(key, prevVal, newVal, prevM, newM) {
    const pill = document.getElementById('feed-action-pill');
    const list = document.getElementById('feed-list');
    const box = document.getElementById('live-change-feed');
    if (!pill || !list || !box) return;

    const names = { phigh: 'P-high', tlow: 'T-low', thigh: 'T-high', plow: 'P-low', pmus: 'Esfuerzo Pmus', fio2: 'FiO₂', drop_stretch: 'Drop & Stretch' };
    const fmt = (k, x) => k === 'tlow' ? `${Number(x).toFixed(2)}s` : (k === 'thigh' ? `${Number(x).toFixed(1)}s` : (k === 'fio2' ? `${x}%` : `${x}`));
    const up = newVal > prevVal;
    pill.textContent = key === 'drop_stretch'
      ? `⬇ Drop & Stretch → ${state.vent.phigh} / ${state.vent.thigh.toFixed(1)}s`
      : `${up ? '↑' : '↓'} ${names[key] || key}: ${fmt(key, prevVal)} → ${fmt(key, newVal)}`;
    pill.style.color = 'var(--primary)';

    const rows = [];
    const addRow = (num, icon, col, head, why) => {
      rows.push(`<div class="flex items-start gap-1.5"><span class="font-mono font-bold shrink-0" style="color:${col}">${num}</span><span><strong style="color:${col}">${icon} ${head}</strong> — ${why}</span></div>`);
    };

    const dSpo2 = Math.round(newM.spo2) - Math.round(prevM.spo2);
    const dCo2 = Math.round(newM.paco2) - Math.round(prevM.paco2);
    const dEt = Math.round(newM.etco2) - Math.round(prevM.etco2);
    const dMap = Math.round(newM.map) - Math.round(prevM.map);
    const dDo2 = Math.round(newM.do2) - Math.round(prevM.do2);
    const dVd = Math.round(newM.vdEff * 100) - Math.round(prevM.vdEff * 100);
    const dShunt = Math.round(newM.effShunt) - Math.round(prevM.effShunt);
    const dVrel = Math.round(newM.vrel) - Math.round(prevM.vrel);

    let step = 1;
    if (key === 'drop_stretch') {
      const ready = state.vent.phigh <= 14 && state.vent.thigh >= 12;
      addRow(`${step++}.`, ready ? '✓' : '⬇', ready ? 'var(--primary)' : 'var(--success)', ready ? `¡Listo para CPAP (8–10 cmH₂O)!` : `Destete progresivo (P-high ${state.vent.phigh} · T-high ${state.vent.thigh.toFixed(1)}s)`, ready ? `el paciente ya ventila sobre CPAP virtual sin desreclutamiento.` : `baja Pmva suavemente (${prevM.mpaw.toFixed(1)} → ${newM.mpaw.toFixed(1)}) dejando más protagonismo espontáneo.`);
    } else if (key === 'phigh') {
      if (newM.overdistCm > 1.2) {
        addRow(`${step++}.`, '⛔', 'var(--error)', `Sobredistensión (${!state.pat.recruitable ? 'SDRA Focal' : `> umbral ${state.pat.overdistThresh}`})`, `aplasta capilares Zona 1 → VD/VT ${Math.round(newM.vdEff * 100)}%, VD ${newM.rvStatus === 'cor_pulmonale' ? 'Septo D' : 'cargado'}.`);
      } else if (up) {
        addRow(`${step++}.`, '↑', 'var(--success)', `Pmva (${prevM.mpaw.toFixed(1)} → ${newM.mpaw.toFixed(1)}) · Ptp ${newM.pl.toFixed(1)}`, `abre alvéolos basales (Shunt ${Math.round(newM.effShunt)}%).`);
      } else {
        addRow(`${step++}.`, '↓', 'var(--warning)', `Pmva (${prevM.mpaw.toFixed(1)} → ${newM.mpaw.toFixed(1)}) · Ptp ${newM.pl.toFixed(1)}`, `menos presión de distensión (alivia VD y retorno venoso).`);
      }
    } else if (key === 'tlow') {
      if (newM.pctPef < 50) {
        addRow(`${step++}.`, '⛔', 'var(--error)', `Corte ${newM.pctPef}% PEF (T-low muy largo)`, `se pierde PEEPi (${newM.peepi.toFixed(1)}) → colapso cíclico y atelectrauma.`);
      } else if (newM.pctPef > 78) {
        addRow(`${step++}.`, '⚠', 'var(--warning)', `Corte ${newM.pctPef}% PEF (T-low muy corto)`, `sale poco volumen (Vrel ${Math.round(newM.vrel)} mL) y retiene CO₂.`);
      } else {
        addRow(`${step++}.`, '✓', 'var(--success)', `Corte ${newM.pctPef}% PEF (Meta TCAV 50–75%)`, `frena colapso (PEEPi ${newM.peepi.toFixed(1)}) y libera ${Math.round(newM.vrel)} mL (${newM.vrelKg.toFixed(1)}/kg).`);
      }
    } else if (key === 'thigh') {
      addRow(`${step++}.`, up ? '↓' : '↑', up ? 'var(--warning)' : 'var(--primary)', `Liberaciones/min (${prevM.rrRel.toFixed(1)} → ${newM.rrRel.toFixed(1)})`, up ? `menos salidas de CO₂ por minuto (sube PaCO₂).` : `más salidas de CO₂ por minuto (lava CO₂ sin soltar T-low).`);
    } else if (key === 'plow') {
      addRow(`${step++}.`, up ? '⚠' : '✓', up ? 'var(--warning)' : 'var(--success)', up ? `Trampa "miedo al cero" (P-low ${newVal})` : `P-low = 0 cmH₂O (TCAV™)`, up ? `frena el PEF (${Math.round(newM.pefLmin)} L/m), baja Vrel (${Math.round(newM.vrel)} mL) y retiene CO₂.` : `máximo gradiente de salida rápida de CO₂.`);
    } else if (key === 'pmus') {
      if (newM.pl > 32 || newM.pendelluft > 55) {
        addRow(`${step++}.`, '⛔', 'var(--error)', `Ptp ${newM.pl.toFixed(1)} cmH₂O · Pendelluft ${newM.pendelluft} mL`, `esfuerzo excesivo (P0.1 ~${newM.p01}) dispara P-SILI y roba aire ventral → dorsal.`);
      } else if (newVal > 0) {
        addRow(`${step++}.`, '✓', 'var(--success)', `Respiración espontánea suave (Ptp ${newM.pl.toFixed(1)})`, `bomba torácica mejora retorno venoso (CO ${newM.co.toFixed(1)}) y ventila bases.`);
      } else {
        addRow(`${step++}.`, '↓', 'var(--muted-foreground)', `Diafragma pasivo (0)`, `pierde beneficio diafragmático; toda la ventilación depende de T-low.`);
      }
    } else if (key === 'fio2') {
      addRow(`${step++}.`, up ? '↑' : '↓', up ? 'var(--primary)' : 'var(--warning)', `Oxígeno inspirado (${newVal}%)`, Math.round(newM.effShunt) > 28 ? `ojo: con Shunt ${Math.round(newM.effShunt)}%, FiO₂ sola no abre alvéolos cerrados.` : `entra más O₂ a alvéolos abiertos.`);
    }

    if (Math.abs(dSpo2) >= 1) {
      addRow(`${step++}.`, dSpo2 > 0 ? '↑' : '↓', dSpo2 > 0 ? 'var(--success)' : 'var(--error)', `SpO₂: ${prevM.spo2}% → ${newM.spo2}%`, dShunt < -1 ? `bajó el Shunt (${Math.round(newM.effShunt)}%).` : (dShunt > 1 ? `subió el Shunt (${Math.round(newM.effShunt)}%).` : `cambio directo en PaO₂.`));
    }
    if (Math.abs(dCo2) >= 1) {
      const capnoNote = (dCo2 > 0 && dEt < 0) ? `EtCO₂ cae a ${Math.round(newM.etco2)} (brecha Δ ${Math.round(newM.co2Grad)}).` : (dVrel > 15 ? `sale más Vrel (${Math.round(newM.vrel)} mL).` : (dVrel < -15 ? `sale menos Vrel (${Math.round(newM.vrel)} mL).` : `cambia ventilación alveolar.`));
      addRow(`${step++}.`, dCo2 > 0 ? '↑' : '↓', dCo2 < 0 ? 'var(--success)' : 'var(--warning)', `PaCO₂: ${Math.round(prevM.paco2)} → ${Math.round(newM.paco2)} mmHg`, capnoNote);
    } else if (dVd >= 3) {
      addRow(`${step++}.`, '↑', 'var(--warning)', `Espacio muerto: ${Math.round(newM.vdEff * 100)}%`, `más alvéolos sin perfusión capilar.`);
    }
    if ((Math.abs(dDo2) >= 35 || Math.abs(dMap) >= 2) && step <= 4) {
      const trap = dSpo2 > 0 && dDo2 < -35;
      addRow(`${step++}.`, dDo2 < 0 ? '↓' : '↑', trap ? 'var(--error)' : (dDo2 > 0 ? 'var(--success)' : 'var(--warning)'), trap ? `¡PaO₂ cosmética! DO₂ cae ${prevM.do2} → ${newM.do2}` : `DO₂ ${prevM.do2} → ${newM.do2} · MAP ${Math.round(newM.map)}`, trap ? `subió SpO₂ pero cayó CO (${newM.co.toFixed(1)} L/m) → menos O₂ real a los tejidos.` : `cambio en retorno venoso / gasto cardíaco.`);
    }

    if (rows.length < 2) {
      addRow(`${step++}.`, '•', 'var(--muted-foreground)', `Estado actual`, `SpO₂ ${newM.spo2}% · PaCO₂ ${Math.round(newM.paco2)} · Ptp ${newM.pl.toFixed(1)} · DO₂ ${newM.do2}.`);
    }

    const danger = newM.overdistCm > 1.2 || newM.pctPef < 48 || newM.pendelluft > 55 || newM.pl > 32 || newM.rvStatus === 'cor_pulmonale';
    box.style.borderColor = danger ? 'var(--error)' : 'var(--primary)';
    list.innerHTML = rows.join('');
  }

  function applyVentChange(key, val) {
    const prevVal = state.vent[key];
    const prevM = { ...sim.m };
    state.vent[key] = val;
    if (key === 'phigh' && state.vent.plow >= state.vent.phigh - 4) state.vent.plow = Math.max(0, state.vent.phigh - 4);
    syncControls();
    updatePhysiology(0.96);
    pushTrendPoint();
    if (prevVal !== val) renderLiveFeed(key, prevVal, val, prevM, sim.m);
    updateUI();
    drawLivingLung(0);
    drawWaveforms();
    drawRightChart();
  }

  function loadCase(key) {
    const cs = CASES[key]; if (!cs) return;
    state.activeCase = key; state.vent = { ...cs.vent }; state.pat = { ...cs.pat };
    if ((key === 'pac_a_psili' || key === 'pac_b_pia' || key === 'focal_ards') && state.level < 3) applyLevel(3);
    syncControls(); prewarm(14); updateUI();
    const pill = document.getElementById('feed-action-pill');
    const list = document.getElementById('feed-list');
    if (pill && list) {
      const caseNotes = {
        pac_a_psili: ['Pac. A · P-SILI', `<strong>Mismo ventilador (28/0/5.0/0.45)</strong>, pero abdomen blando (PIA 5) + esfuerzo violento (Pmus 18) → <strong>Ptp ${sim.m.pl.toFixed(1)} cmH₂O ⛔</strong> y Pendelluft ${sim.m.pendelluft} mL. Ahora pulsa <strong>4 · Pac. B (PIA 22)</strong> para comparar.`],
        pac_b_pia: ['Pac. B · PIA 22', `<strong>Mismo ventilador (28/0/5.0/0.45)</strong>, pero Pancreatitis con PIA 22 mmHg (Ppl +${sim.m.pplBasal.toFixed(0)}) y RASS −3 → <strong>Ptp real ${sim.m.pl.toFixed(1)} cmH₂O ⚠</strong> (bases sub-reclutadas). Prueba subir P-high a 30–32 y acortar T-low a 0.35s.`],
        focal_ards: ['SDRA Focal', `Pulmón consolidado <strong>NO reclutable</strong>: P-high alto sobredistiende pulmón sano, desploma DO₂ (${sim.m.do2}) y provoca <strong>Cor Pulmonale (Septo D)</strong>. Ejemplo clásico de cuándo <strong>abandonar APRV</strong>.`],
        copd_danger: ['EPOC · Peligro', `τ espiratoria altísima (${sim.m.tauExp.toFixed(2)}s): APRV atrapa PEEPi (${sim.m.peepi.toFixed(1)}), desploma MAP/DO₂ y sobrecarga el VD. <strong>Contraindicación fisiológica directa.</strong>`]
      };
      const cn = caseNotes[key];
      pill.textContent = cn ? cn[0] : 'Caso cargado';
      list.innerHTML = cn ? `<div>${cn[1]}</div>` : `<div class="text-[var(--muted-foreground)]">Mueve <strong>P-high</strong>, <strong>T-low</strong> o <strong>T-high</strong> arriba para ver aquí en vivo y ordenado cada cambio de SpO₂, PaCO₂, Ptp y DO₂.</div>`;
    }
    drawLivingLung(0); drawWaveforms(); drawRightChart();
  }

  // Hover/click inspection on living lung -> opens floating popover right at mouse cursor!
  const lungCanvas = document.getElementById('canvas-lung');
  function inspectLungAt(clientX, clientY) {
    const r = lungCanvas.getBoundingClientRect();
    const x = clientX - r.left, y = clientY - r.top;
    const hit = sim.hitZones.find(z => x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h);
    if (hit) {
      state.hoverZone = hit.zoneIdx ?? null;
      const meta = hit.zoneIdx === 0 ? ['ZONA 1', 'Pulmón Superior (Ventral)']
        : hit.zoneIdx === 1 ? ['ZONA 2', 'Pulmón Medio']
        : hit.zoneIdx === 2 ? ['ZONA 3', 'Bases del Pulmón (Dorsal)']
        : (hit.msg.startsWith('Diafragma') ? ['Pmus', 'Diafragma (Esfuerzo Muscular)'] : ['TRÁQUEA', 'Vía Aérea y Bronquios']);
      showCustomTip(meta[0], meta[1], hit.msg, clientX, clientY);
    } else {
      state.hoverZone = null;
      hideTip();
    }
  }
  lungCanvas.addEventListener('mousemove', e => inspectLungAt(e.clientX, e.clientY));
  lungCanvas.addEventListener('click', e => inspectLungAt(e.clientX, e.clientY));
  lungCanvas.addEventListener('mouseleave', () => { state.hoverZone = null; hideTip(); });

  // Levels & cases
  [1, 2, 3].forEach(n => document.getElementById(`lvl-${n}`).addEventListener('click', () => applyLevel(n)));
  document.querySelectorAll('[data-case]').forEach(b => b.addEventListener('click', () => loadCase(b.dataset.case)));

  // Trigger an immediate release right now so user can watch T-low on demand!
  document.getElementById('btn-release-now').addEventListener('click', () => { sim.cycleT = Math.max(0, state.vent.thigh - 0.04); });

  // Drop & Stretch interactive weaning step (-2 P-high, +1.0s T-high, gentle waking spontaneous effort & resolving ARDS)
  document.getElementById('btn-drop-stretch').addEventListener('click', () => {
    const prevM = { ...sim.m };
    const prevP = state.vent.phigh;
    state.vent.phigh = Math.max(10, state.vent.phigh - 2);
    state.vent.thigh = Math.min(15.0, Math.round((state.vent.thigh + 1.0) * 10) / 10);
    if (state.vent.pmus < 8) state.vent.pmus = Math.min(8, state.vent.pmus + 1);
    if (state.vent.fio2 > 40) state.vent.fio2 = Math.max(40, state.vent.fio2 - 5);
    if (state.pat.cst < 54) state.pat.cst = Math.min(54, state.pat.cst + 3);
    if (state.pat.baseShunt > 18) state.pat.baseShunt = Math.max(18, state.pat.baseShunt - 5);
    if (state.vent.plow >= state.vent.phigh - 4) state.vent.plow = Math.max(0, state.vent.phigh - 4);
    state.activeCase = 'custom';
    syncControls(); updatePhysiology(0.96); pushTrendPoint();
    renderLiveFeed('drop_stretch', prevP, state.vent.phigh, prevM, sim.m);
    updateUI(); drawLivingLung(0); drawWaveforms(); drawRightChart();
  });

  // 3-Tab Clinical Guide & Perlas Modal + Pac. A / Pac. B quick-load buttons
  document.getElementById('btn-glossary').addEventListener('click', () => document.getElementById('glossary-modal').classList.remove('hidden'));
  document.getElementById('btn-close-glossary').addEventListener('click', () => document.getElementById('glossary-modal').classList.add('hidden'));
  document.getElementById('glossary-modal').addEventListener('click', e => { if (e.target.id === 'glossary-modal') e.target.classList.add('hidden'); });
  document.querySelectorAll('.gtab-btn').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.gtab;
    document.querySelectorAll('.gtab-btn').forEach(x => x.dataset.active = x.dataset.gtab === k ? 'true' : 'false');
    ['siglas', 'perlas', 'auto'].forEach(t => document.getElementById(`gtab-${t}`).classList.toggle('hidden', t !== k));
  }));
  document.getElementById('btn-load-paca').addEventListener('click', () => { document.getElementById('glossary-modal').classList.add('hidden'); loadCase('pac_a_psili'); });
  document.getElementById('btn-load-pacb').addEventListener('click', () => { document.getElementById('glossary-modal').classList.add('hidden'); loadCase('pac_b_pia'); });

  // Quick pills & -/+ steppers
  document.querySelectorAll('[data-qphigh]').forEach(b => b.addEventListener('click', () => applyVentChange('phigh', Number(b.dataset.qphigh))));
  document.querySelectorAll('[data-qtlow]').forEach(b => b.addEventListener('click', () => applyVentChange('tlow', Number(b.dataset.qtlow))));
  document.querySelectorAll('[data-qthigh]').forEach(b => b.addEventListener('click', () => applyVentChange('thigh', Number(b.dataset.qthigh))));
  document.querySelectorAll('[data-qplow]').forEach(b => b.addEventListener('click', () => applyVentChange('plow', Number(b.dataset.qplow))));
  document.querySelectorAll('[data-qpmus]').forEach(b => b.addEventListener('click', () => applyVentChange('pmus', Number(b.dataset.qpmus))));

  const LIMITS = { phigh: [10, 38], tlow: [0.15, 1.40], thigh: [1.5, 15.0], plow: [0, 12], pmus: [0, 20] };
  document.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => {
    const key = b.dataset.step, delta = Number(b.dataset.delta), [mn, mx] = LIMITS[key];
    const next = Math.round(Math.max(mn, Math.min(mx, state.vent[key] + delta)) * 100) / 100;
    applyVentChange(key, next);
  }));

  ['phigh', 'tlow', 'thigh', 'plow', 'pmus', 'fio2'].forEach(k => {
    document.getElementById(`c-${k}`).addEventListener('input', e => applyVentChange(k, Number(e.target.value)));
  });

  // Left tabs
  document.getElementById('tab-vent').addEventListener('click', () => {
    document.getElementById('pane-vent').classList.remove('hidden'); document.getElementById('pane-pat').classList.add('hidden');
    document.getElementById('tab-vent').dataset.active = 'true'; document.getElementById('tab-pat').dataset.active = 'false';
  });
  document.getElementById('tab-pat').addEventListener('click', () => {
    document.getElementById('pane-vent').classList.add('hidden'); document.getElementById('pane-pat').classList.remove('hidden');
    document.getElementById('tab-vent').dataset.active = 'false'; document.getElementById('tab-pat').dataset.active = 'true';
  });

  const bindPat = (id, key) => document.getElementById(id).addEventListener('input', e => {
    state.pat[key] = Number(e.target.value); state.pat.isCopd = state.pat.raw >= 18 && state.pat.cst >= 55;
    state.activeCase = 'custom'; syncControls(); updatePhysiology(0.96); pushTrendPoint(); updateUI(); drawLivingLung(0); drawRightChart();
  });
  bindPat('p-pia', 'pia'); bindPat('p-cst', 'cst'); bindPat('p-raw', 'raw'); bindPat('p-shunt', 'baseShunt'); bindPat('p-thresh', 'overdistThresh');
  document.getElementById('btn-recr-yes').addEventListener('click', () => { state.pat.recruitable = true; state.activeCase = 'custom'; syncControls(); updatePhysiology(0.96); pushTrendPoint(); updateUI(); drawLivingLung(0); drawRightChart(); });
  document.getElementById('btn-recr-no').addEventListener('click', () => { state.pat.recruitable = false; state.activeCase = 'custom'; syncControls(); updatePhysiology(0.96); pushTrendPoint(); updateUI(); drawLivingLung(0); drawRightChart(); });

  // Right chart tabs
  document.getElementById('rtab-trend').addEventListener('click', () => {
    state.rightTab = 'trend';
    document.getElementById('rtab-trend').dataset.active = 'true'; document.getElementById('rtab-tlow').dataset.active = 'false';
    document.getElementById('btn-clear-trend').classList.remove('hidden');
    document.getElementById('leg-2').textContent = 'PaCO₂'; drawRightChart();
  });
  document.getElementById('rtab-tlow').addEventListener('click', () => {
    state.rightTab = 'tlow';
    document.getElementById('rtab-trend').dataset.active = 'false'; document.getElementById('rtab-tlow').dataset.active = 'true';
    document.getElementById('btn-clear-trend').classList.add('hidden');
    document.getElementById('leg-2').textContent = '50–75% TCAV'; drawRightChart();
  });
  document.getElementById('btn-clear-trend').addEventListener('click', () => {
    sim.trend = [{ t: sim.t, spo2: sim.m.spo2, paco2: sim.m.paco2, pctPef: sim.m.pctPef }]; drawRightChart();
  });

  // Capnography quick toggle + "Todas las curvas ▾" dropdown + Time scale (12s / 18s / 30s)
  const syncCurvesUI = () => {
    const capBtn = document.getElementById('btn-capno-quick');
    if (capBtn) capBtn.dataset.active = state.curves.capno ? 'true' : 'false';
    const map = { paw: 'chk-c-paw', flow: 'chk-c-flow', capno: 'chk-c-capno', vol: 'chk-c-vol', palv: 'chk-c-palv', pmus: 'chk-c-pmus' };
    Object.entries(map).forEach(([k, id]) => {
      const el = document.getElementById(id);
      if (el) el.checked = !!state.curves[k];
    });
  };
  document.getElementById('btn-capno-quick').addEventListener('click', () => {
    state.curves.capno = !state.curves.capno;
    syncCurvesUI();
    drawWaveforms();
  });
  const curvesMenuBtn = document.getElementById('btn-curves-menu');
  const curvesDrop = document.getElementById('curves-dropdown');
  curvesMenuBtn.addEventListener('click', e => {
    e.stopPropagation();
    const isHidden = curvesDrop.classList.toggle('hidden');
    curvesMenuBtn.dataset.active = isHidden ? 'false' : 'true';
  });
  curvesDrop.addEventListener('click', e => e.stopPropagation());
  document.addEventListener('click', () => {
    if (!curvesDrop.classList.contains('hidden')) {
      curvesDrop.classList.add('hidden');
      curvesMenuBtn.dataset.active = 'false';
    }
  });
  document.getElementById('btn-curves-all').addEventListener('click', () => {
    ['paw', 'flow', 'capno', 'vol', 'palv', 'pmus'].forEach(k => { state.curves[k] = true; });
    syncCurvesUI();
    drawWaveforms();
  });
  [['chk-c-paw', 'paw'], ['chk-c-flow', 'flow'], ['chk-c-capno', 'capno'], ['chk-c-vol', 'vol'], ['chk-c-palv', 'palv'], ['chk-c-pmus', 'pmus']].forEach(([id, key]) => {
    document.getElementById(id).addEventListener('change', e => {
      state.curves[key] = e.target.checked;
      if (!state.curves.paw && !state.curves.flow && !state.curves.capno && !state.curves.vol && !state.curves.pmus) {
        state.curves.paw = true;
      }
      syncCurvesUI();
      drawWaveforms();
    });
  });
  document.getElementById('sel-window').addEventListener('change', e => {
    state.windowSec = Number(e.target.value) || 12;
    drawWaveforms();
  });
  syncCurvesUI();

  /* =====================================================================
     FLOATING MOUSE-HOVER CLINICAL TOOLTIP POPOVER (STARTS WITH SIGLA!)
     ===================================================================== */
  const TIP_DICT = {
    lvl1: ['NIVEL 1', 'Modo Básico (Lenguaje Simple)', 'Muestra los controles en español directo (Presión Alta, Tiempo Soltar) y oculta parámetros avanzados para aprender los fundamentos de APRV.'],
    lvl2: ['TCAV™', 'Nivel 2 · Time-Controlled Adaptive Ventilation', 'Protocolo clínico estándar de APRV: P-low en 0 cmH₂O y T-low ajustado para cortar el flujo espiratorio al 75% del pico (%PEF) en SDRA.'],
    lvl3: ['NIVEL 3', 'Modo Avanzado (Ptp / Pendelluft / DO₂)', 'Desbloquea Presión Transpulmonar (Ptp = Palv − Ppl), Pendelluft oculto, DO₂ y POCUS de Ventrículo Derecho para analizar P-SILI y cor pulmonale.'],
    case_tcav: ['TCAV™', 'Caso 1 · APRV Óptimo (Pulmón Abierto)', 'SDRA difuso reclutado correctamente: T-low 0.30s corta en ~60–75% PEF, mantiene PEEPi protectora y evita colapso dorsal.'],
    case_tlow: ['T-low ↑', 'Caso 2 · Liberación Larga (Atelectrauma)', 'T-low demasiado largo (1.10s → 17% PEF): se escapa PEEPi, las bases colapsan en cada ciclo (atelectrauma masivo) y cae SpO₂.'],
    case_pac_a: ['PAC. A · P-SILI', 'Autoevaluación · Sepsis + Drive Violento', 'Parámetros 28/0/5.0/0.45 con abdomen blando (PIA 5) y esfuerzo intenso (Pmus 18): Ptp se dispara >40 cmH₂O → riesgo inminente de P-SILI y neumotórax.'],
    case_pac_b: ['PAC. B · PIA 22', 'Autoevaluación · Pancreatitis + PIA 22 mmHg', 'Exactamente los mismos números en pantalla (28/0/5.0/0.45), pero PIA 22 eleva Ppl basal a +16 cmH₂O → Ptp real baja (~14 cmH₂O) y bases sub-reclutadas.'],
    case_focal: ['SDRA FOCAL', 'Caso 5 · Pulmón Focal No Reclutable', 'Consolidación lobar fija: subir P-high no abre el lóbulo hepatizado, sobredistiende pulmón sano, hunde DO₂ y provoca Cor Pulmonale (Septo D). Indica salir de APRV.'],
    case_copd: ['EPOC', 'Caso 6 · Obstructivo (Contraindicación Directa)', 'En EPOC τ > 1.5s: APRV atrapa presión severa, aplasta capilares, dispara PaCO₂, sobrecarga el VD y desploma MAP/DO₂.'],
    alarm: ['ESTADO', 'Monitor de Seguridad / Red Flags', 'Resume alertas críticas activas: Cor Pulmonale, P-SILI (Ptp >32), colapso (%PEF <50%), DO₂ bajo, Zona 1, hipercapnia o hipotensión.'],
    release_now: ['T-low ↓', 'Soltar Ahora (Liberación Manual)', 'Dispara inmediatamente una caída a P-low para observar en vivo el pico de flujo espiratorio, el corte al 75% PEF y la onda de capnografía.'],
    glossary: ['GUÍA UCI', 'Guía Clínica, 5 Perlas y Autoevaluación', 'Abre el manual de bolsillo con siglas/fórmulas, 5 Perlas y trampas de UCI y la comparación interactiva Paciente A vs Paciente B.'],
    drop_stretch: ['DESTETE', 'Técnica Drop & Stretch (Bajar y Estirar)', 'Con FiO₂ ≤40%, baja P-high 2 cmH₂O y estira T-high +1.0s paso a paso hasta P-high 12–14 / T-high 12–15s → pasar a CPAP 8–10 cmH₂O.'],
    pause: ['PAUSA', 'Congelar / Reanudar Simulación', 'Congela todas las curvas y el pulmón en el instante exacto para medir el corte al 75% del PEF en clase o con colegas.'],
    theme: ['TEMA', 'Modo Oscuro / Claro', 'Alterna entre modo UCI oscuro y fondo claro para proyectores o lectura con luz natural.'],
    tab_vent: ['APRV', 'Pestaña Controles del Ventilador', 'Ajusta en vivo P-high, T-low, T-high, P-low, Pmus, FiO₂ o ejecuta Drop & Stretch viendo los efectos en paralelo.'],
    tab_pat: ['PULMÓN / PIA', 'Pestaña Mecánica Pulmonar y PIA', 'Modifica PIA (Presión Intraabdominal), fenotipo Difuso vs Focal, Cst, Raw, Shunt basal y umbral de sobredistensión.'],
    pia: ['PIA', 'Presión Intraabdominal (mmHg)', 'Normal <8 mmHg. En pancreatitis, ascitis u obesidad (>12–22 mmHg) eleva la presión pleural basal (Ppl), reduciendo la Ptp real que llega al alvéolo.'],
    recruit_mode: ['FENOTIPO', 'Reclutabilidad (Difuso vs Focal)', 'SDRA difuso recluta bien con APRV; en SDRA focal consolidado la P-high sobredistiende pulmón sano y sobrecarga el ventrículo derecho (salir de APRV).'],
    phigh: ['P-high', 'Presión Alta Sostenida (cmH₂O)', 'CPAP continua 85–90% del ciclo (= Pplat previa, típico 24–30). Sube Pmva y abre bases; si sobredistiende aplasta capilares (Zona 1) y baja DO₂.'],
    tlow: ['T-low', 'Tiempo de Liberación (segundos)', 'Control estrella de TCAV™ (0.35–0.60s en SDRA): bota CO₂ pero corta al 75% del PEF para crear auto-PEEP protectora (PEEPi) sin colapsar bases.'],
    thigh: ['T-high', 'Tiempo en Presión Alta (segundos)', 'Tiempo en meseta alta (4–6s inicio; hasta 12–15s en destete Drop & Stretch). Si falta lavar CO₂, acorta T-high antes que alargar T-low.'],
    plow: ['P-low', 'Presión Baja durante T-low (cmH₂O)', 'En TCAV™ siempre se fija en 0 cmH₂O para maximizar PEF y barrer CO₂ rápido; subirla por "miedo al cero" frena el flujo y empeora retención de CO₂.'],
    pmus: ['Pmus', 'Esfuerzo Muscular del Diafragma (cmH₂O)', 'Respiración espontánea sobre P-high. Suave (4–7) ayuda al retorno venoso y ventila bases; violento (>12–18) dispara Ptp >35–45 → P-SILI y Pendelluft.'],
    fio2: ['FiO₂', 'Fracción Inspirada de Oxígeno (%)', 'Porcentaje de O₂ entregado (21–100%). Al bajar FiO₂ ≤40% con SpO₂ estable se puede iniciar destete Drop & Stretch.'],
    live_feed: ['EN VIVO', 'Monitor de Efecto de tu Cambio', 'Cada vez que mueves un control, lista en orden (1, 2, 3, 4) qué sube, qué baja y alerta de trampas (PaO₂ cosmética, P-low >0, P-SILI).'],
    rr_rel: ['FR rel', 'Liberaciones por Minuto (Ciclos/min)', 'Frecuencia de liberaciones = 60 / (T-high + T-low). Acortar T-high sube liberaciones/min para barrer CO₂.'],
    th_pct: ['% T-high', 'Porcentaje del Ciclo en Presión Alta', 'Fracción del tiempo total que el pulmón pasa inflado (objetivo APRV clásico: 85–95% del ciclo).'],
    cst: ['Cst', 'Complianza Estática (mL/cmH₂O)', 'Elasticidad pulmonar. SDRA rígido: 20–35 (τ corta, colapsa en milisegundos); EPOC: >60 (τ larga, atrapa aire).'],
    raw: ['Raw', 'Resistencia de Vía Aérea (cmH₂O/L/s)', 'Oposición al paso de aire en bronquios/TET. Alta en EPOC o tapones mucosos: alarga τ_exp, atrapa PEEPi e inclina la capnografía.'],
    shunt: ['Qs/Qt', 'Shunt Intrapulmonar (Sangre sin O₂)', 'Sangre venosa que pasa por zonas cerradas sin oxigenarse. En SDRA difuso baja al reclutar con P-high y T-low al 75% PEF.'],
    thresh: ['UMBRAL', 'Umbral de Sobredistensión (cmH₂O)', 'Presión límite sobre la cual el pulmón deja de reclutar, aplasta capilares (Zona 1), sube VD/VT y sobrecarga el ventrículo derecho.'],
    lung_stage: ['PULMÓN', 'Animación Fisiológica en Tiempo Real', 'Pasa el mouse sobre la Tráquea, cada Zona (1, 2, 3) o el Diafragma abajo para ver su explicación exacta en vivo.'],
    phase_pill: ['FASE', 'Fase Actual del Ciclo APRV', 'Indica si el ventilador está manteniendo la meseta de reclutamiento (T-high) o ejecutando la liberación ultrabreve (T-low).'],
    peepi: ['PEEPi', 'PEEP Intrínseca Terapéutica (cmH₂O)', 'Colchón de presión atrapado intencionalmente al cortar T-low al 75% PEF; sostiene abiertas las bases sin subir P-low.'],
    mpaw: ['Pmva', 'Presión Media de la Vía Aérea (cmH₂O)', '[(P-high·T-high)+(P-low·T-low)]/Ttot. Motor principal de la oxigenación; si es excesiva comprime el retorno venoso y hace caer CO y DO₂.'],
    vrel: ['Vrel', 'Volumen de Liberación (mL y mL/kg PCP)', 'Meta protectora: 4–8 mL/kg PCP. Si supera 8–10 mL/kg indica T-low largo o necesidad de Drop & Stretch / control del drive.'],
    pl: ['Ptp', 'Presión Transpulmonar (Palv − Ppl)', 'Tensión alveolar real. Esfuerzo alto (Ppl negativa) la dispara >35–45 cmH₂O (P-SILI); PIA alta (Ppl positiva) la amortigua (<15 = sub-reclutado).'],
    pend: ['PEND.', 'Pendelluft Oculto (mL)', 'Trasvase interno de aire desde zona ventral hacia bases cuando el diafragma tracciona demasiado fuerte, generando lesión regional P-SILI.'],
    pef: ['%PEF', 'Corte del Flujo Pico Espiratorio (TCAV™)', 'Porcentaje del PEF donde se corta T-low. Meta TCAV™: 75% en SDRA (50–75% general). <50% = atelectrauma; flujo a 0 = error crítico.'],
    capno: ['EtCO₂', 'Capnografía en Tiempo Real (mmHg)', 'Muestra un pico de CO₂ en cada liberación T-low y ondas menores en cada respiración espontánea (Pmus) sobre T-high.'],
    curves: ['CURVAS', 'Menú "Todas las Curvas"', 'Activa o desactiva simultáneamente Presión (Paw), Flujo (%PEF), Capnografía, Volumen, Palv punteada y Pmus.'],
    window_sec: ['TIEMPO', 'Escala Horizontal de Curvas (s)', 'Cambia cuántos segundos de curvas se ven en pantalla (12s, 18s o 30s) para ver más ciclos APRV a la vez.'],
    c_paw: ['Paw', 'Curva de Presión en Vía Aérea (cmH₂O)', 'Muestra la meseta sostenida en P-high, las caídas breves a P-low y la línea punteada del colchón PEEPi.'],
    c_palv: ['Palv', 'Presión Alveolar Real (Línea Punteada)', 'Presión verdadera dentro del alvéolo: durante T-low nunca cae a 0 si el corte %PEF se hace a tiempo (se frena en PEEPi).'],
    waves_box: ['ONDAS', 'Monitor Multiparamétrico de Curvas', 'Presión (azul), Flujo con banda verde TCAV 50–75% PEF (verde), Capnografía (blanca), Volumen (violeta) y Pmus (magenta).'],
    spo2: ['SpO₂', 'Saturación Periférica de Oxígeno (%)', 'Meta UCI 92–96%. Siempre audita junto con CO y DO₂ para evitar el sesgo de la "PaO₂ cosmética".'],
    pf: ['PaO₂/FiO₂', 'Índice de Kirby (Oxigenación)', 'Gravedad de hipoxemia: >300 normal · 200–300 leve · 100–200 moderada · <100 SDRA severo (<80 considerar ECMO-VV).'],
    paco2: ['PaCO₂', 'Presión Arterial de CO₂ (mmHg)', 'Normal: 35–45 mmHg. Si sube y pH <7.25: acorta T-high o permite esfuerzo suave — nunca alargues T-low a flujo 0.'],
    ph: ['pH', 'Equilibrio Ácido-Base Arterial', 'Normal: 7.35–7.45. Tolerar hipercapnia permisiva solo si pH ≥ 7.25 sin disfunción de VD ni hipertensión intracraneana.'],
    etco2: ['EtCO₂', 'CO₂ al Final de la Espiración (mmHg)', 'Pico final del capnograma (normal 3–5 mmHg bajo PaCO₂). Si hay sobredistensión (Zona 1), EtCO₂ CAE mientras PaCO₂ SUBE.'],
    co2grad: ['ΔCO₂', 'Gradiente PaCO₂ − EtCO₂ (mmHg)', 'Brecha entre CO₂ arterial y espirado (normal ≤5 mmHg). Si pasa de 12–15 mmHg delata Espacio Muerto alveolar o bajo gasto cardíaco.'],
    mv: ['MV', 'Ventilación Minuto Total (L/min)', 'Volumen total movilizado por minuto (liberaciones T-low + respiración espontánea sobre T-high).'],
    vdvt: ['VD/VT', 'Espacio Muerto Fisiológico (%)', 'Porcentaje del aire que llega a alvéolos SIN sangre capilar. Sube cuando P-high excesivo, SDRA focal o EPOC aplastan los vasos.'],
    map: ['MAP', 'Presión Arterial Media (mmHg)', 'Objetivo ≥65 mmHg. Asegurar euvolemia antes de iniciar APRV; Pmva excesiva o atrapamiento en EPOC desploman el retorno venoso.'],
    co: ['CO', 'Gasto Cardíaco (L/min)', 'Volumen bombeado por minuto. Cae cuando la presión intratorácica comprime venas cavas o sobrecarga el ventrículo derecho.'],
    do2: ['DO₂', 'Transporte Sistémico de Oxígeno (mL/min)', 'DO₂ = CO × CaO₂ × 10 (normal ~850–1050; crítico <650). Audita si una subida de SpO₂ realmente mejora O₂ tisular o es "PaO₂ cosmética".'],
    rv_pocus: ['VD · POCUS', 'Estado del Ventrículo Derecho (Cor Pulmonale)', 'Normal (VD/VI <0.6) vs Sobrecarga vs Septo en D (cor pulmonale agudo por RVP alta en sobredistensión, SDRA focal o hipercapnia).'],
    tau: ['τ_exp', 'Constante de Tiempo Espiratoria (s)', 'Producto Rexp × Cst. En SDRA severo es ultracorta (0.20–0.45s → colapsa rápido); en EPOC es larga (>1.5s → atrapamiento).'],
    mp: ['MP', 'Mechanical Power (Potencia Mecánica · J/min)', 'Energía entregada por minuto al pulmón. Sube peligrosamente (>20 J/min) con T-low muy largo o Pendelluft severo.'],
    trend_box: ['GRÁFICO', 'Tendencia Temporal / Mapa T-low', 'Permite seguir en vivo cómo evolucionan SpO₂, PaCO₂ y %PEF tras cada cambio, o ver el mapa completo de T-low.'],
    rtab_trend: ['TENDENCIA', 'Curva Histórica en Vivo', 'Registra paso a paso tus cambios de SpO₂ (verde), PaCO₂ (ámbar) y %PEF (azul) en el tiempo.'],
    rtab_tlow: ['MAPA', 'Mapa T-low vs %PEF y SpO₂', 'Muestra de un vistazo qué valores de T-low caen dentro de la franja verde segura de TCAV™ (50–75% PEF).'],
    clear_trend: ['LIMPIAR', 'Reiniciar Tendencia', 'Borra el historial del gráfico de tendencia para iniciar una nueva titulación desde cero.'],
    verdict: ['RESUMEN', 'Diagnóstico Fisiológico en Vivo', 'Interpreta automáticamente el estado actual del pulmón, Ptp, VD y DO₂ y sugiere la conducta exacta en cabecera.'],
    gas_panel: ['GASES', 'Gasometría Arterial Completa en Vivo', 'Muestra simultáneamente ácido-base (pH, PaCO₂, HCO₃⁻, BE) y oxigenación (PAO₂, PaO₂, D(A−a)O₂, SaO₂) con alerta de colores.'],
    gas_color_mode: ['ALERTA', 'Modo de Alerta de Colores', 'Con colores: Verde = normal, Naranja = alterado leve/moderado, Rojo = crítico. Sin colores: modo neutro para evaluar en clase.'],
    gas_hco3: ['HCO₃⁻', 'Bicarbonato Plasmático (mEq/L)', 'Normal: 22–26 mEq/L. Refleja el componente metabólico y compensación renal.'],
    gas_be: ['BE', 'Exceso de Base (mEq/L)', 'Normal: -2 a +2 mEq/L. Negativo = acidosis metabólica; positivo = alcalosis metabólica.'],
    gas_pao2_alv: ['PAO₂', 'Presión Alveolar de Oxígeno (mmHg)', 'Oxígeno disponible dentro del alvéolo según FiO₂ y PaCO₂.'],
    gas_pao2: ['PaO₂', 'Presión Arterial de Oxígeno (mmHg)', 'Normal: 75–100 mmHg. Cae en hipoxemia por Shunt y sube al reclutar con P-high / TCAV™.'],
    gas_aa: ['D(A−a)O₂', 'Gradiente Alvéolo-Arterial (mmHg)', 'Diferencia PAO₂ − PaO₂ (normal ≤ 20 mmHg). Elevado indica Shunt o colapso basal real.'],
    font_size: ['TEXTO', 'Tamaño de Letra (A / A+ / A++)', 'Aumenta o reduce el tamaño de todos los textos, botones y etiquetas del simulador para lectura cómoda o proyección en clase.']
  };

  const popover = document.getElementById('hover-popover');
  const hpSigla = document.getElementById('hp-sigla');
  const hpTitle = document.getElementById('hp-title');
  const hpBody = document.getElementById('hp-body');
  let activeTipEl = null;

  function positionPopover(clientX, clientY) {
    if (!popover || popover.classList.contains('hidden')) return;
    const pad = 14;
    const vw = window.innerWidth || 1280, vh = window.innerHeight || 720;
    const w = popover.offsetWidth || 280, h = popover.offsetHeight || 96;
    let left = clientX + pad;
    let top = clientY + pad;
    if (left + w + 8 > vw) left = Math.max(8, clientX - w - pad);
    if (top + h + 8 > vh) top = Math.max(8, clientY - h - pad);
    popover.style.left = `${Math.round(left)}px`;
    popover.style.top = `${Math.round(top)}px`;
  }
  function showCustomTip(sigla, title, body, clientX, clientY) {
    if (!popover) return;
    if (hpSigla) hpSigla.textContent = sigla;
    if (hpTitle) hpTitle.textContent = title;
    if (hpBody) hpBody.textContent = body;
    popover.classList.remove('hidden');
    positionPopover(clientX, clientY);
  }
  function showTip(el, clientX, clientY) {
    if (!popover || !el) return;
    const key = el.getAttribute('data-tip');
    const entry = TIP_DICT[key];
    if (!entry) return;
    activeTipEl = el;
    showCustomTip(entry[0], entry[1], entry[2], clientX, clientY);
  }
  function hideTip() {
    activeTipEl = null;
    if (popover) popover.classList.add('hidden');
  }
  document.addEventListener('mouseover', e => {
    if (e.target && e.target.id === 'canvas-lung') return;
    const target = e.target?.closest?.('[data-tip]');
    if (target) showTip(target, e.clientX || 200, e.clientY || 200);
    else if (activeTipEl) hideTip();
  });
  document.addEventListener('mousemove', e => {
    if (e.target && e.target.id === 'canvas-lung') return;
    if (activeTipEl) positionPopover(e.clientX || 200, e.clientY || 200);
  });
  document.addEventListener('mouseout', e => {
    if (!activeTipEl) return;
    const rel = e.relatedTarget?.closest?.('[data-tip]');
    if (!rel) hideTip();
  });
  document.addEventListener('scroll', hideTip, true);

  document.getElementById('sel-gas-color')?.addEventListener('change', () => updateUI());
  document.getElementById('btn-gas-toggle')?.addEventListener('click', e => {
    const b = document.getElementById('gas-live-body');
    if (!b) return;
    const hid = b.classList.toggle('hidden');
    e.target.textContent = hid ? '+' : '−';
  });

  function applyFontSize(sz) {
    const mode = (sz === 'lg' || sz === 'xl') ? sz : 'md';
    document.documentElement.classList.remove('fs-lg', 'fs-xl');
    if (mode === 'lg') document.documentElement.classList.add('fs-lg');
    else if (mode === 'xl') document.documentElement.classList.add('fs-xl');
    document.querySelectorAll('.fs-btn').forEach(b => { b.dataset.active = b.dataset.fs === mode ? 'true' : 'false'; });
    try { localStorage.setItem('vm_font_size', mode); } catch (_) {}
    drawLivingLung(0); drawWaveforms(); drawRightChart(); drawPleth();
  }
  document.querySelectorAll('.fs-btn').forEach(b => b.addEventListener('click', () => applyFontSize(b.dataset.fs)));
  try { const savedFs = localStorage.getItem('vm_font_size'); if (savedFs) applyFontSize(savedFs); } catch (_) {}

  document.getElementById('btn-pause').addEventListener('click', e => { state.running = !state.running; e.target.textContent = state.running ? '⏸' : '▶'; });
  document.getElementById('btn-theme')?.addEventListener('click', () => { document.documentElement.classList.toggle('light'); window.dispatchEvent(new Event('themechange')); });
  window.addEventListener('themechange', () => { drawLivingLung(0); drawWaveforms(); drawRightChart(); drawPleth(); });
  window.addEventListener('resize', () => { drawLivingLung(0); drawWaveforms(); drawRightChart(); drawPleth(); });

  let last = performance.now(), acc = 0, ticks = 0;
  function frame(now) {
    const dt = Math.min(0.06, (now - last) / 1000); last = now;
    if (state.running) {
      sim.animT += dt; acc += dt;
      while (acc >= DT) {
        stepPhysics(); acc -= DT; ticks++;
        if (ticks % 20 === 0) { updatePhysiology(0.35); updateUI(); }
        if (ticks % 70 === 0) { pushTrendPoint(); drawRightChart(); }
      }
      drawLivingLung(dt); drawWaveforms(); drawPleth();
    }
    requestAnimationFrame(frame);
  }
  applyLevel(2); syncControls(); prewarm(14); updateUI();
  drawLivingLung(0); drawWaveforms(); drawRightChart(); drawPleth();
  requestAnimationFrame(frame);
})();
</script>
<script src="../assets/vm-controls-engine.js"></script>
</body>
</html>

```


## 9.6 index.html (2,483 líneas)

_Simulador 4 · Simulador General Multi-Modo v2.0 (VCV, PCV, PRVC, PSV, CPAP, APRV, Davenport, Poder Mecánico 5 comp., Cisatracurio, 8 alarmas)_

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Simulador de Ventilación Mecánica v2.0 — Integración 7 Ecosistemas</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    :root {
      --background: #0f172a;
      --card: #1e293b;
      --content: #0f172a;
      --border: #334155;
      --card-border: #334155;
      --foreground: #f1f5f9;
      --muted-foreground: #94a3b8;
      --primary: #38bdf8;
      --primary-foreground: #0f172a;
      --success: #22c55e;
      --warning: #f59e0b;
      --error: #ef4444;
      --chart-1: #f87171;
      --chart-2: #38bdf8;
      --chart-3: #4ade80;
      --chart-4: #fbbf24;
      --chart-5: #c084fc;
      --chart-6: #22d3ee;
    }
    html.light {
      --background: #f8fafc;
      --card: #ffffff;
      --content: #f1f5f9;
      --border: #cbd5e1;
      --card-border: #e2e8f0;
      --foreground: #0f172a;
      --muted-foreground: #475569;
      --primary: #0284c7;
      --primary-foreground: #ffffff;
      --success: #16a34a;
      --warning: #d97706;
      --error: #dc2626;
      --chart-1: #dc2626;
      --chart-2: #0284c7;
      --chart-3: #16a34a;
      --chart-4: #d97706;
      --chart-5: #9333ea;
      --chart-6: #0891b2;
    }
    input[type="range"] { accent-color: var(--primary); }
    .tab-btn[data-active="true"],
    .mode-btn[data-active="true"],
    .pill-toggle[data-active="true"],
    .fs-btn[data-active="true"] {
      background-color: var(--primary);
      color: var(--primary-foreground);
      border-color: var(--primary);
    }
    /* Layout-locked typography scaling: root stays 16px so Tailwind spacing, widths, gaps & header NEVER shift! */
    html { font-size: 16px; scrollbar-gutter: stable; --fs: 1; }
    html.fs-lg { --fs: 1.13; }
    html.fs-xl { --fs: 1.25; }
    body { overflow-x: hidden; }
    .font-mono { font-variant-numeric: tabular-nums; }
    main * { min-width: 0; }
    html.fs-lg main .text-xs, html.fs-xl main .text-xs,
    html.fs-lg #hover-popover .text-xs, html.fs-xl #hover-popover .text-xs,
    html.fs-lg [id*="modal"] .text-xs, html.fs-xl [id*="modal"] .text-xs { font-size: calc(0.75rem * var(--fs)) !important; line-height: 1.38 !important; }
    html.fs-lg main .text-sm, html.fs-xl main .text-sm,
    html.fs-lg #hover-popover .text-sm, html.fs-xl #hover-popover .text-sm,
    html.fs-lg [id*="modal"] .text-sm, html.fs-xl [id*="modal"] .text-sm { font-size: calc(0.875rem * var(--fs)) !important; line-height: 1.4 !important; }
    html.fs-lg main .text-base, html.fs-xl main .text-base { font-size: calc(1rem * var(--fs)) !important; line-height: 1.35 !important; }
    html.fs-lg main .text-lg, html.fs-xl main .text-lg { font-size: calc(1.125rem * var(--fs)) !important; line-height: 1.28 !important; }
    html.fs-lg main .text-xl, html.fs-xl main .text-xl { font-size: calc(1.25rem * var(--fs)) !important; line-height: 1.22 !important; }
    html.fs-lg main .text-2xl, html.fs-xl main .text-2xl { font-size: calc(1.5rem * var(--fs)) !important; line-height: 1.15 !important; }
    html.fs-lg main [class*="text-[0."], html.fs-xl main [class*="text-[0."],
    html.fs-lg #hover-popover [class*="text-[0."], html.fs-xl #hover-popover [class*="text-[0."] { font-size: calc(0.76rem * var(--fs)) !important; line-height: 1.35 !important; }
    html.fs-lg .gas-pill, html.fs-xl .gas-pill { font-size: calc(0.88rem * var(--fs)) !important; }
    html.fs-lg #hover-popover, html.fs-xl #hover-popover { max-width: 24rem; }
    html.fs-lg header .text-xs { font-size: 0.81rem !important; }
    html.fs-xl header .text-xs { font-size: 0.85rem !important; }
    html.fs-lg header .text-sm { font-size: 0.94rem !important; }
    html.fs-xl header .text-sm { font-size: 1rem !important; }
    canvas { display: block; }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
    .abg-card { background: var(--content); border: 1px solid var(--card-border); border-radius: 0.65rem; padding: 0.55rem 0.65rem; transition: border-color 0.2s; }
    .abg-track { position: relative; height: 7px; border-radius: 999px; background: var(--card); border: 1px solid var(--border); overflow: visible; }
    .abg-normal-band { position: absolute; top: 0; bottom: 0; background: var(--success); opacity: 0.34; border-radius: 999px; }
    .abg-marker { position: absolute; top: 50%; width: 11px; height: 11px; border-radius: 999px; transform: translate(-50%, -50%); border: 2px solid var(--card); box-shadow: 0 0 0 1.5px currentColor; transition: left 0.22s ease; }
    [data-tip] { cursor: help; }
    div[data-tip], button[data-tip], select[data-tip], section[data-tip] { cursor: default; }
    button[data-tip], select[data-tip] { cursor: pointer; }
    label[data-tip], span[data-tip] { text-decoration: underline dotted rgba(148,163,184,0.45); text-underline-offset: 2px; }
    .mon-card { transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease; }
    @keyframes cardPulse {
      0% { transform: scale(1); }
      35% { transform: scale(1.03); }
      100% { transform: scale(1); }
    }
    .mon-card.card-flash-up { border-color: var(--primary) !important; box-shadow: 0 0 0 2px rgba(56,189,248,0.35); animation: cardPulse 0.45s ease; }
    .mon-card.card-flash-ok { border-color: var(--success) !important; box-shadow: 0 0 0 2px rgba(34,197,94,0.38); animation: cardPulse 0.45s ease; }
    .mon-card.card-flash-warn { border-color: var(--warning) !important; box-shadow: 0 0 0 2px rgba(245,158,11,0.4); animation: cardPulse 0.45s ease; }
    .mon-card.card-flash-err { border-color: var(--error) !important; box-shadow: 0 0 0 2px rgba(239,68,68,0.45); animation: cardPulse 0.45s ease; }
    .delta-chip { display: inline-block; font-family: ui-monospace, monospace; font-size: 0.68rem; font-weight: 800; padding: 0 4px; border-radius: 4px; line-height: 1.35; }
    .gas-pill {
      display: inline-flex; align-items: center; justify-content: center;
      min-width: 4.4rem; padding: 0.2rem 0.55rem; border-radius: 0.45rem;
      font-family: ui-monospace, monospace; font-weight: 800; font-size: 0.88rem;
      line-height: 1.25; font-variant-numeric: tabular-nums; transition: background-color 0.22s, color 0.22s;
    }
    .gas-ok { background: #1e8e00; color: #ffffff; }
    .gas-warn { background: #ea580c; color: #ffffff; }
    .gas-err { background: #dc2626; color: #ffffff; }
    .gas-plain { background: var(--content); color: var(--foreground); border: 1px solid var(--border); }
    #hover-popover {
      position: fixed; z-index: 95; max-width: 21rem; pointer-events: none;
      background: var(--card); color: var(--foreground); border: 1.5px solid var(--primary);
      border-radius: 0.65rem; padding: 0.6rem 0.75rem; box-shadow: 0 12px 28px rgba(0,0,0,0.45);
    }
  </style>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,700;1,800&family=Barlow:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&family=IBM+Plex+Mono:wght@500;600;700&family=Outfit:wght@600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./assets/vm-design-system.css" />
</head>
<body class="bg-[var(--background)] text-[var(--foreground)] antialiased m-0 p-0 min-h-screen text-sm">
  <div class="max-w-[1480px] mx-auto px-3 py-3 space-y-3">

    <!-- TOP BAR -->
    <header class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-8 h-8 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center font-bold text-sm shrink-0">
            VM
          </div>
          <div class="min-w-0">
            <h1 class="text-base font-semibold leading-tight tracking-tight truncate">Simulador de Ventilación Mecánica v2.0</h1>
            <p class="text-xs text-[var(--muted-foreground)] truncate">6 Modos (VCV/PCV/PRVC/PSV/CPAP/APRV) · Pes/PL · MAP/CO · Poder Mecánico · Pasa el mouse sobre cualquier sigla</p>
          </div>
        </div>

        <!-- 6 Mode Selector -->
        <div class="flex flex-wrap items-center gap-1" role="group" aria-label="Modos ventilatorios">
          <button class="mode-btn px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[var(--border)] bg-[var(--content)] hover:opacity-90 transition cursor-pointer" data-mode="VCV" data-active="true" data-tip="mode_vcv">A/C VCV</button>
          <button class="mode-btn px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[var(--border)] bg-[var(--content)] hover:opacity-90 transition cursor-pointer" data-mode="PCV" data-active="false" data-tip="mode_pcv">A/C PCV</button>
          <button class="mode-btn px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[var(--border)] bg-[var(--content)] hover:opacity-90 transition cursor-pointer" data-mode="PRVC" data-active="false" data-tip="mode_prvc">PRVC</button>
          <button class="mode-btn px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[var(--border)] bg-[var(--content)] hover:opacity-90 transition cursor-pointer" data-mode="PSV" data-active="false" data-tip="mode_psv">PSV</button>
          <button class="mode-btn px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[var(--border)] bg-[var(--content)] hover:opacity-90 transition cursor-pointer" data-mode="CPAP" data-active="false" data-tip="mode_cpap">CPAP</button>
          <button class="mode-btn px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[var(--border)] bg-[var(--content)] hover:opacity-90 transition cursor-pointer" data-mode="APRV" data-active="false" data-tip="mode_aprv">APRV</button>
        </div>

        <!-- Maneuver & Transport Controls -->
        <div class="flex flex-wrap items-center gap-1.5">
          <div class="flex items-center gap-0.5 bg-[var(--content)] p-0.5 rounded-lg border border-[var(--border)]" data-tip="font_size" role="group" aria-label="Tamaño de letra">
            <button class="fs-btn px-2 py-1 text-xs font-bold rounded cursor-pointer" data-fs="md" data-active="true">A</button>
            <button class="fs-btn px-2 py-1 text-xs font-bold rounded cursor-pointer" data-fs="lg" data-active="false">A+</button>
            <button class="fs-btn px-2 py-1 text-xs font-bold rounded cursor-pointer" data-fs="xl" data-active="false">A++</button>
          </div>
          <button id="btn-pause" class="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[var(--border)] bg-[var(--content)] hover:opacity-90 transition cursor-pointer" data-tip="btn_pause">⏸ Pausar</button>
          <button id="btn-insp-hold" class="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[var(--border)] bg-[var(--content)] hover:opacity-90 transition cursor-pointer" data-tip="btn_insp_hold">Hold Insp.</button>
          <button id="btn-exp-hold" class="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[var(--border)] bg-[var(--content)] hover:opacity-90 transition cursor-pointer" data-tip="btn_exp_hold">Hold Esp.</button>
          <button id="btn-fluid" class="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[var(--border)] bg-[var(--content)] hover:opacity-90 transition cursor-pointer" data-tip="btn_fluid">💧 Bolo 500 mL</button>
          <button id="btn-theme" class="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[var(--border)] bg-[var(--content)] hover:opacity-90 transition cursor-pointer" data-tip="btn_theme">☀/☾ Tema</button>
          <button id="btn-reset" class="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-[var(--border)] bg-[var(--content)] hover:opacity-90 transition cursor-pointer" data-tip="btn_reset">↺ Reset</button>
        </div>
      </div>

      <!-- Presets, Asynchronies & Window -->
      <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--card-border)]">
        <label class="flex items-center gap-1.5 text-xs font-medium text-[var(--muted-foreground)]" data-tip="sel_preset">
          <span>Perfil clínico:</span>
          <select id="sel-preset" class="bg-[var(--content)] text-[var(--foreground)] border border-[var(--border)] rounded-lg px-2 py-1 text-xs font-medium cursor-pointer">
            <option value="normal_no_effort">Normal intubado sin esfuerzo</option>
            <option value="normal_effort">Normal intubado con esfuerzo</option>
            <option value="normal_low_effort">Normal intubado esfuerzo bajo</option>
            <option value="normal_intense_effort">Normal intubado esfuerzo intenso</option>
            <option value="copd">EPOC (Raw 25, Cst 100)</option>
            <option value="asthma">Crisis Asmática (Raw 30, Cst 40)</option>
            <option value="mild_ards">SDRA Leve (Cst 30, Shunt 15%)</option>
            <option value="moderate_ards">SDRA Moderado (Cst 25, Shunt 25%)</option>
            <option value="severe_ards">SDRA Severo (Cst 20, Shunt 40%)</option>
            <option value="covid_initial">COVID Inicial · Fenotipo L (Cst 50, Shunt 20%)</option>
            <option value="covid_ards">COVID SDRA · Fenotipo H (Cst 25, Shunt 35%)</option>
            <option value="obesity">Obesidad / Pared Torácica Rígida (Pes alta)</option>
            <option value="custom">Personalizado</option>
          </select>
        </label>

        <label class="flex items-center gap-1.5 text-xs font-medium text-[var(--muted-foreground)]" data-tip="sel_async">
          <span>Asincronías:</span>
          <select id="sel-async" class="bg-[var(--content)] text-[var(--foreground)] border border-[var(--border)] rounded-lg px-2 py-1 text-xs font-medium cursor-pointer">
            <option value="none">— Ninguna (libre) —</option>
            <option value="ineffective">1. Esfuerzos inefectivos simples</option>
            <option value="flow_starvation">2. Hambre de flujo en VCV</option>
            <option value="double_trigger">3. Doble disparo en VCV</option>
            <option value="late_cycling_copd">4. Ciclado tardío + esfuerzos inefectivos (EPOC PSV)</option>
            <option value="early_cycling_pcv">5. Ciclado precoz / prematuro en PCV</option>
          </select>
        </label>

        <div class="flex items-center gap-1.5 ml-auto" data-tip="sel_window">
          <span class="text-xs text-[var(--muted-foreground)]">Ventana:</span>
          <button class="pill-toggle px-2 py-1 text-xs rounded-md border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-timescale="7" data-active="false">7 s</button>
          <button class="pill-toggle px-2 py-1 text-xs rounded-md border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-timescale="15" data-active="true">15 s</button>
          <button class="pill-toggle px-2 py-1 text-xs rounded-md border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-timescale="30" data-active="false">30 s</button>
        </div>
      </div>

      <!-- Active Alarms Strip -->
      <div id="alarm-bar" class="hidden flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--card-border)] text-xs"></div>
    </header>

    <!-- BEDSIDE MONITOR STRIP (8 Cards with Live Highlight + Delta Chips + Hover Popovers) -->
    <section class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2" aria-label="Monitor de cabecera">
      <div id="card-m-spo2" class="mon-card bg-[var(--card)] border border-[var(--border)] rounded-lg px-2.5 py-2" data-tip="m_spo2">
        <div class="text-xs text-[var(--muted-foreground)] flex justify-between items-center gap-1"><span>SpO₂</span><span id="delta-m-spo2" class="delta-chip hidden"></span><span>%</span></div>
        <div id="m-spo2" class="text-xl font-bold font-mono tabular-nums mt-0.5">97</div>
        <div id="m-pf-sub" class="text-xs text-[var(--muted-foreground)] font-mono tabular-nums">P/F 410</div>
      </div>
      <div id="card-m-map" class="mon-card bg-[var(--card)] border border-[var(--border)] rounded-lg px-2.5 py-2" data-tip="m_map">
        <div class="text-xs text-[var(--muted-foreground)] flex justify-between items-center gap-1"><span>MAP / CO</span><span id="delta-m-map" class="delta-chip hidden"></span></div>
        <div class="flex items-baseline gap-1.5 mt-0.5">
          <span id="m-map" class="text-xl font-bold font-mono tabular-nums">84</span>
          <span id="m-co" class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">4.9 L/m</span>
        </div>
        <div id="m-hr-sub" class="text-xs text-[var(--muted-foreground)] font-mono tabular-nums">FC 75 · EtCO₂ 36</div>
      </div>
      <div id="card-m-ppeak" class="mon-card bg-[var(--card)] border border-[var(--border)] rounded-lg px-2.5 py-2" data-tip="m_ppeak">
        <div class="text-xs text-[var(--muted-foreground)] flex justify-between items-center gap-1"><span>Ppico</span><span id="delta-m-ppeak" class="delta-chip hidden"></span></div>
        <div id="m-ppeak" class="text-xl font-bold font-mono tabular-nums mt-0.5">17.3</div>
        <div id="m-pmean-sub" class="text-xs text-[var(--muted-foreground)] font-mono tabular-nums">Pmed 7.2</div>
      </div>
      <div id="card-m-pplat" class="mon-card bg-[var(--card)] border border-[var(--border)] rounded-lg px-2.5 py-2" data-tip="m_pplat">
        <div class="text-xs text-[var(--muted-foreground)] flex justify-between items-center gap-1"><span>Pmeseta</span><span id="delta-m-pplat" class="delta-chip hidden"></span></div>
        <div id="m-pplat" class="text-xl font-bold font-mono tabular-nums mt-0.5">13.3</div>
        <div id="m-dp-sub" class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">ΔP 8.3 · PL 8.1</div>
      </div>
      <div id="card-m-peep" class="mon-card bg-[var(--card)] border border-[var(--border)] rounded-lg px-2.5 py-2" data-tip="m_peep">
        <div class="text-xs text-[var(--muted-foreground)] flex justify-between items-center gap-1"><span>PEEPtot</span><span id="delta-m-peep" class="delta-chip hidden"></span></div>
        <div id="m-peeptot" class="text-xl font-bold font-mono tabular-nums mt-0.5">5.0</div>
        <div id="m-autopeep-sub" class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">Auto 0.0</div>
      </div>
      <div id="card-m-vte" class="mon-card bg-[var(--card)] border border-[var(--border)] rounded-lg px-2.5 py-2" data-tip="m_vte">
        <div class="text-xs text-[var(--muted-foreground)] flex justify-between items-center gap-1"><span>VTe</span><span id="delta-m-vte" class="delta-chip hidden"></span></div>
        <div id="m-vte" class="text-xl font-bold font-mono tabular-nums mt-0.5">500</div>
        <div id="m-vtkg-sub" class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">6.7 mL/kg</div>
      </div>
      <div id="card-m-ve" class="mon-card bg-[var(--card)] border border-[var(--border)] rounded-lg px-2.5 py-2" data-tip="m_ve">
        <div class="text-xs text-[var(--muted-foreground)] flex justify-between items-center gap-1"><span>VE / f</span><span id="delta-m-ve" class="delta-chip hidden"></span></div>
        <div class="flex items-baseline gap-1.5 mt-0.5">
          <span id="m-ve" class="text-xl font-bold font-mono tabular-nums">7.0</span>
          <span id="m-rr" class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">14 rpm</span>
        </div>
        <div id="m-ie-sub" class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">I:E 1:3.3 · τ 0.48s</div>
      </div>
      <div id="card-m-ph" class="mon-card bg-[var(--card)] border border-[var(--border)] rounded-lg px-2.5 py-2" data-tip="m_ph">
        <div class="text-xs text-[var(--muted-foreground)] flex justify-between items-center gap-1"><span>ABG pH</span><span id="delta-m-ph" class="delta-chip hidden"></span></div>
        <div id="m-ph" class="text-xl font-bold font-mono tabular-nums mt-0.5">7.40</div>
        <div id="m-abg-sub" class="text-xs font-mono tabular-nums text-[var(--muted-foreground)]">CO₂ 38 · O₂ 85</div>
      </div>
    </section>

    <!-- MAIN GRID -->
    <div class="grid grid-cols-1 xl:grid-cols-12 gap-3 items-start">

      <!-- LEFT (7/12): Visualizations + Clinical Coach -->
      <div class="xl:col-span-7 space-y-3 min-w-0">
        <section class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--card-border)]">
            <div class="flex flex-wrap items-center gap-1.5">
              <button class="tab-btn px-2.5 py-1 text-xs font-medium rounded-lg border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-view="waveforms" data-active="true" data-tip="tab_wave">Curvas en Vivo</button>
              <button class="tab-btn px-2.5 py-1 text-xs font-medium rounded-lg border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-view="loops" data-active="false" data-tip="tab_loops">Bucles P-V / F-V</button>
              <button class="tab-btn px-2.5 py-1 text-xs font-medium rounded-lg border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-view="abg" data-active="false" data-tip="tab_abg">Gasometría y Davenport</button>
              <button class="tab-btn px-2.5 py-1 text-xs font-medium rounded-lg border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-view="lung" data-active="false" data-tip="tab_lung">Pulmón y Fórmulas</button>
            </div>

            <div id="waveform-toggles" class="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)]">
              <label class="flex items-center gap-1 cursor-pointer" data-tip="ov_palv"><input id="chk-palv" type="checkbox" checked class="accent-[var(--primary)]" /> Palv</label>
              <label class="flex items-center gap-1 cursor-pointer" data-tip="ov_pes"><input id="chk-pes" type="checkbox" class="accent-[var(--primary)]" /> Pes</label>
              <label class="flex items-center gap-1 cursor-pointer" data-tip="ov_pmus"><input id="chk-pmus" type="checkbox" checked class="accent-[var(--primary)]" /> Pmus</label>
              <label class="flex items-center gap-1 cursor-pointer" data-tip="ov_capno"><input id="chk-capno" type="checkbox" checked class="accent-[var(--primary)]" /> Capno</label>
              <select id="sel-zone" class="bg-[var(--content)] text-[var(--foreground)] border border-[var(--border)] rounded px-1.5 py-0.5 text-xs cursor-pointer" data-tip="ov_zone">
                <option value="standard">Zona Estándar (6–8 mL/kg)</option>
                <option value="ards">Zona SDRA (4–6 mL/kg)</option>
                <option value="none">Sin zona segura</option>
              </select>
            </div>
          </div>

          <!-- VIEW 1: Waveforms -->
          <div id="view-waveforms" class="space-y-2">
            <div class="relative w-full">
              <canvas id="canvas-waveforms" class="w-full rounded-lg border border-[var(--card-border)]" height="460"></canvas>
              <div id="hold-indicator" class="hidden absolute top-2 right-2 px-2.5 py-1 rounded-md bg-[var(--warning)] text-black text-xs font-bold shadow">MANIOBRA ACTIVA</div>
              <div id="pharma-indicator" class="hidden absolute top-2 left-2 px-2.5 py-1 rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-semibold shadow">Cisatracurio</div>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="flex items-center gap-1" data-tip="leg_paw"><span class="inline-block w-3 h-0.5" style="background:var(--chart-1)"></span> Paw</span>
                <span class="flex items-center gap-1" data-tip="ov_palv"><span class="inline-block w-3 h-0.5 border-t-2 border-dashed" style="border-color:var(--chart-4)"></span> Palv</span>
                <span class="flex items-center gap-1" data-tip="ov_pes"><span class="inline-block w-3 h-0.5 border-t-2 border-dotted" style="border-color:var(--primary)"></span> Pes</span>
                <span class="flex items-center gap-1" data-tip="ov_pmus"><span class="inline-block w-3 h-0.5" style="background:var(--chart-5)"></span> Pmus</span>
                <span class="flex items-center gap-1" data-tip="leg_flow"><span class="inline-block w-3 h-0.5" style="background:var(--chart-2)"></span> Flujo</span>
                <span class="flex items-center gap-1" data-tip="leg_vol"><span class="inline-block w-3 h-0.5" style="background:var(--chart-3)"></span> Vol</span>
                <span class="flex items-center gap-1" data-tip="ov_capno"><span class="inline-block w-3 h-0.5" style="background:var(--chart-6)"></span> EtCO₂</span>
              </div>
              <span id="cursor-readout" class="font-mono tabular-nums">Pausa para inspeccionar valores</span>
            </div>
          </div>

          <!-- VIEW 2: Loops -->
          <div id="view-loops" class="hidden space-y-2">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <div class="space-y-1" data-tip="loop_pv">
                <div class="text-xs font-semibold text-[var(--muted-foreground)] flex justify-between">
                  <span>Bucle Presión–Volumen (P–V)</span>
                  <span id="loop-cstat-label" class="font-mono tabular-nums">Cst = 60 mL/cmH₂O</span>
                </div>
                <canvas id="canvas-pv" class="w-full rounded-lg border border-[var(--card-border)]" height="320"></canvas>
              </div>
              <div class="space-y-1" data-tip="loop_fv">
                <div class="text-xs font-semibold text-[var(--muted-foreground)] flex justify-between">
                  <span>Bucle Flujo–Volumen (F–V)</span>
                  <span id="loop-pef-label" class="font-mono tabular-nums">PEF</span>
                </div>
                <canvas id="canvas-fv" class="w-full rounded-lg border border-[var(--card-border)]" height="320"></canvas>
              </div>
            </div>
            <p class="text-xs text-[var(--muted-foreground)]">
              <strong>Interpretación didáctica:</strong> En P–V la pendiente refleja C<sub>st</sub> y la anchura refleja resistencia R<sub>aw</sub>; si hay fuga de circuito el bucle no cierra en cero. En F–V la concavidad espiratoria ("cuchara") y el flujo teleespiratorio &ne; 0 revelan obstrucción y Auto-PEEP; las oscilaciones en diente de sierra indican secreciones.
            </p>
          </div>

          <!-- VIEW 3: INTUITIVE CLINICAL GASOMETRY & 4-QUADRANT ACID-BASE MAP -->
          <div id="view-abg" class="hidden space-y-3">
            <!-- 1. HERO CLINICAL DIAGNOSIS + ACTION BANNER -->
            <div id="abg-hero-card" class="rounded-xl border border-[var(--border)] bg-[var(--content)] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div class="space-y-0.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-[0.78rem] font-bold uppercase tracking-wide text-[var(--muted-foreground)]">Diagnóstico Gasométrico:</span>
                  <span id="abg-diagnosis-badge" class="px-2 py-0.5 rounded-full text-xs font-extrabold border border-[var(--success)] bg-[var(--card)] text-[var(--success)]">✓ Equilibrio Normal</span>
                  <span id="abg-berlin-note" class="px-2 py-0.5 rounded-full text-xs font-bold border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]">Oxigenación normal (P/F &gt; 300)</span>
                </div>
                <p id="abg-action-hint" class="text-xs text-[var(--foreground)] leading-snug">
                  Gasometría en rango objetivo. Mueve FR, VT, PEEP o FiO₂ a la derecha para ver cómo se desplazan los marcadores en tiempo real.
                </p>
              </div>
              <div class="text-[0.78rem] text-[var(--muted-foreground)] shrink-0">
                Pasa el mouse sobre cualquier tarjeta para ver la sigla y qué significa.
              </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
              <!-- LEFT 7/12: 6 VISUAL RANGE GAUGES (TERMÓMETROS) + 4 COMPACT COMPLEMENTARY CARDS -->
              <div class="lg:col-span-7 space-y-2.5">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <!-- 1. pH -->
                  <div id="abg-card-ph" class="abg-card space-y-1.5" data-tip="abg_ph">
                    <div class="flex items-center justify-between">
                      <div><span class="font-mono font-extrabold text-xs text-[var(--primary)]">pH</span> <span class="text-[0.78rem] text-[var(--muted-foreground)]">Acidez sangre</span></div>
                      <span id="abg-st-ph" class="px-1.5 py-0.5 rounded text-[0.72rem] font-mono font-bold bg-[var(--card)] text-[var(--success)]">NORMAL ✓</span>
                    </div>
                    <div class="flex items-baseline justify-between font-mono tabular-nums">
                      <span id="abg-ph" class="text-xl font-extrabold">7.40</span>
                      <span class="text-[0.75rem] text-[var(--muted-foreground)]">Meta: 7.35–7.45</span>
                    </div>
                    <div class="abg-track">
                      <div class="abg-normal-band" style="left:50%;width:14.3%"></div>
                      <div id="abg-dot-ph" class="abg-marker" style="left:57%;background:var(--success);color:var(--success)"></div>
                    </div>
                    <div class="flex justify-between text-[0.68rem] font-mono text-[var(--muted-foreground)]"><span>7.00 Ácido</span><span>7.35–7.45</span><span>7.70 Alcalino</span></div>
                  </div>

                  <!-- 2. PaCO2 -->
                  <div id="abg-card-paco2" class="abg-card space-y-1.5" data-tip="abg_paco2">
                    <div class="flex items-center justify-between">
                      <div><span class="font-mono font-extrabold text-xs text-[var(--primary)]">PaCO₂</span> <span class="text-[0.78rem] text-[var(--muted-foreground)]">Ventilación</span></div>
                      <span id="abg-st-paco2" class="px-1.5 py-0.5 rounded text-[0.72rem] font-mono font-bold bg-[var(--card)] text-[var(--success)]">NORMAL ✓</span>
                    </div>
                    <div class="flex items-baseline justify-between font-mono tabular-nums">
                      <span><strong id="abg-paco2" class="text-xl font-extrabold">38.0</strong> <span class="text-[0.75rem] text-[var(--muted-foreground)]">mmHg</span></span>
                      <span class="text-[0.75rem] text-[var(--muted-foreground)]">Meta: 35–45</span>
                    </div>
                    <div class="abg-track">
                      <div class="abg-normal-band" style="left:25%;width:12.5%"></div>
                      <div id="abg-dot-paco2" class="abg-marker" style="left:29%;background:var(--success);color:var(--success)"></div>
                    </div>
                    <div class="flex justify-between text-[0.68rem] font-mono text-[var(--muted-foreground)]"><span>15 Bajo</span><span>35–45</span><span>95 Retiene CO₂</span></div>
                  </div>

                  <!-- 3. HCO3 -->
                  <div id="abg-card-hco3" class="abg-card space-y-1.5" data-tip="abg_hco3">
                    <div class="flex items-center justify-between">
                      <div><span class="font-mono font-extrabold text-xs text-[var(--primary)]">HCO₃⁻</span> <span class="text-[0.78rem] text-[var(--muted-foreground)]">Bicarbonato</span></div>
                      <span id="abg-st-hco3" class="px-1.5 py-0.5 rounded text-[0.72rem] font-mono font-bold bg-[var(--card)] text-[var(--success)]">NORMAL ✓</span>
                    </div>
                    <div class="flex items-baseline justify-between font-mono tabular-nums">
                      <span><strong id="abg-hco3" class="text-xl font-extrabold">23.5</strong> <span class="text-[0.75rem] text-[var(--muted-foreground)]">mEq/L</span></span>
                      <span class="text-[0.75rem] text-[var(--muted-foreground)]">Meta: 22–26</span>
                    </div>
                    <div class="abg-track">
                      <div class="abg-normal-band" style="left:43.7%;width:12.5%"></div>
                      <div id="abg-dot-hco3" class="abg-marker" style="left:48%;background:var(--success);color:var(--success)"></div>
                    </div>
                    <div class="flex justify-between text-[0.68rem] font-mono text-[var(--muted-foreground)]"><span>8 Acid. met.</span><span>22–26</span><span>40 Alc. met.</span></div>
                  </div>

                  <!-- 4. PaO2 -->
                  <div id="abg-card-pao2" class="abg-card space-y-1.5" data-tip="abg_pao2">
                    <div class="flex items-center justify-between">
                      <div><span class="font-mono font-extrabold text-xs text-[var(--primary)]">PaO₂</span> <span class="text-[0.78rem] text-[var(--muted-foreground)]">Oxígeno arterial</span></div>
                      <span id="abg-st-pao2" class="px-1.5 py-0.5 rounded text-[0.72rem] font-mono font-bold bg-[var(--card)] text-[var(--success)]">NORMAL ✓</span>
                    </div>
                    <div class="flex items-baseline justify-between font-mono tabular-nums">
                      <span><strong id="abg-pao2" class="text-xl font-extrabold">85.4</strong> <span class="text-[0.75rem] text-[var(--muted-foreground)]">mmHg</span></span>
                      <span class="text-[0.75rem] text-[var(--muted-foreground)]">Meta: 75–110</span>
                    </div>
                    <div class="abg-track">
                      <div class="abg-normal-band" style="left:20.4%;width:16%"></div>
                      <div id="abg-dot-pao2" class="abg-marker" style="left:25%;background:var(--success);color:var(--success)"></div>
                    </div>
                    <div class="flex justify-between text-[0.68rem] font-mono text-[var(--muted-foreground)]"><span>30 Hipoxemia</span><span>80–100</span><span>250 Hiperoxia</span></div>
                  </div>

                  <!-- 5. SaO2 -->
                  <div id="abg-card-sao2" class="abg-card space-y-1.5" data-tip="abg_sao2">
                    <div class="flex items-center justify-between">
                      <div><span class="font-mono font-extrabold text-xs text-[var(--primary)]">SaO₂</span> <span class="text-[0.78rem] text-[var(--muted-foreground)]">Saturación O₂</span></div>
                      <span id="abg-st-sao2" class="px-1.5 py-0.5 rounded text-[0.72rem] font-mono font-bold bg-[var(--card)] text-[var(--success)]">ÓPTIMA ✓</span>
                    </div>
                    <div class="flex items-baseline justify-between font-mono tabular-nums">
                      <span id="abg-sao2" class="text-xl font-extrabold">96.8%</span>
                      <span class="text-[0.75rem] text-[var(--muted-foreground)]">Meta UCI: 92–98%</span>
                    </div>
                    <div class="abg-track">
                      <div class="abg-normal-band" style="left:77%;width:20%"></div>
                      <div id="abg-dot-sao2" class="abg-marker" style="left:91%;background:var(--success);color:var(--success)"></div>
                    </div>
                    <div class="flex justify-between text-[0.68rem] font-mono text-[var(--muted-foreground)]"><span>65% Crítica</span><span>92–98%</span><span>100%</span></div>
                  </div>

                  <!-- 6. PaO2 / FiO2 (Kirby / Berlin) -->
                  <div id="abg-card-pf" class="abg-card space-y-1.5" data-tip="abg_pf">
                    <div class="flex items-center justify-between">
                      <div><span class="font-mono font-extrabold text-xs text-[var(--primary)]">PaO₂/FiO₂</span> <span class="text-[0.78rem] text-[var(--muted-foreground)]">Índice Kirby</span></div>
                      <span id="abg-st-pf" class="px-1.5 py-0.5 rounded text-[0.72rem] font-mono font-bold bg-[var(--card)] text-[var(--success)]">NORMAL ✓</span>
                    </div>
                    <div class="flex items-baseline justify-between font-mono tabular-nums">
                      <span id="abg-pf" class="text-xl font-extrabold">407</span>
                      <span class="text-[0.75rem] text-[var(--muted-foreground)]">Normal &gt; 300</span>
                    </div>
                    <div class="abg-track">
                      <div class="abg-normal-band" style="left:60%;width:40%"></div>
                      <div id="abg-dot-pf" class="abg-marker" style="left:81%;background:var(--success);color:var(--success)"></div>
                    </div>
                    <div class="flex justify-between text-[0.68rem] font-mono text-[var(--muted-foreground)]"><span>&lt;100 Severo</span><span>200 Mod</span><span>&gt;300 Normal</span></div>
                  </div>
                </div>

                <!-- 4 SECONDARY GASES STRIP (COLOR-CODED + HOVER ACRONYM POPOVERS) -->
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono tabular-nums">
                  <div class="abg-card" data-tip="abg_be">
                    <div class="text-[0.75rem] text-[var(--muted-foreground)] font-sans flex justify-between"><strong class="font-mono text-[var(--foreground)]">BE</strong><span>(-2 a +2)</span></div>
                    <div id="abg-be" class="text-base font-extrabold mt-0.5">0.0</div>
                    <div class="text-[0.72rem] text-[var(--muted-foreground)] font-sans">Exceso de base</div>
                  </div>
                  <div class="abg-card" data-tip="abg_paet">
                    <div class="text-[0.75rem] text-[var(--muted-foreground)] font-sans flex justify-between"><strong class="font-mono text-[var(--foreground)]">ΔCO₂</strong><span>(≤5)</span></div>
                    <div id="abg-paet" class="text-base font-extrabold mt-0.5">2.0</div>
                    <div class="text-[0.72rem] text-[var(--muted-foreground)] font-sans">Brecha P(a-et)CO₂</div>
                  </div>
                  <div class="abg-card" data-tip="abg_pao2_alv">
                    <div class="text-[0.75rem] text-[var(--muted-foreground)] font-sans flex justify-between"><strong class="font-mono text-[var(--foreground)]">PAO₂</strong><span>mmHg</span></div>
                    <div id="abg-pao2-alv" class="text-base font-extrabold mt-0.5">102.0</div>
                    <div class="text-[0.72rem] text-[var(--muted-foreground)] font-sans">O₂ en alvéolo</div>
                  </div>
                  <div class="abg-card" data-tip="abg_aa">
                    <div class="text-[0.75rem] text-[var(--muted-foreground)] font-sans flex justify-between"><strong class="font-mono text-[var(--foreground)]">A-a</strong><span>(&lt;20)</span></div>
                    <div id="abg-aa" class="text-base font-extrabold mt-0.5">16.6</div>
                    <div class="text-[0.72rem] text-[var(--muted-foreground)] font-sans">Gradiente alveolar</div>
                  </div>
                </div>
              </div>

              <!-- RIGHT 5/12: CLEAR 4-QUADRANT ACID-BASE MAP + 3-STEP BEDSIDE GUIDE -->
              <div class="lg:col-span-5 space-y-2">
                <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-xl p-2.5 space-y-1.5" data-tip="abg_davenport">
                  <div class="flex items-center justify-between text-xs">
                    <span class="font-bold">Mapa Ácido-Base (4 Cuadrantes)</span>
                    <span class="text-[0.75rem] font-mono text-[var(--muted-foreground)]">pH vs HCO₃⁻</span>
                  </div>
                  <canvas id="canvas-davenport" class="w-full rounded-lg border border-[var(--card-border)]" height="270"></canvas>
                </div>

                <!-- 3-STEP BEDSIDE READING GUIDE -->
                <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-xl p-2.5 space-y-1 text-[0.81rem]">
                  <div class="font-bold text-xs text-[var(--primary)]">Lectura rápida en 3 pasos:</div>
                  <div id="abg-step-1" class="leading-snug"><strong>1. pH:</strong> Normal (7.40).</div>
                  <div id="abg-step-2" class="leading-snug"><strong>2. Causa (CO₂ vs HCO₃⁻):</strong> Ventilación y componente metabólico equilibrados.</div>
                  <div id="abg-step-3" class="leading-snug"><strong>3. Oxigenación:</strong> PaO₂ 85 mmHg · P/F 407 (sin hipoxemia).</div>
                </div>
              </div>
            </div>
          </div>

          <!-- VIEW 4: Lung + Live Formulas -->
          <div id="view-lung" class="hidden">
            <div class="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
              <div class="md:col-span-5 flex flex-col items-center bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-3" data-tip="lung_anim">
                <div class="text-xs font-semibold text-[var(--muted-foreground)] w-full flex justify-between mb-1">
                  <span>Pulmón Animado</span>
                  <span id="lung-safety-badge" class="font-semibold">Zona Segura</span>
                </div>
                <svg id="svg-lung" viewBox="0 0 260 250" class="w-full max-w-[250px] h-auto" aria-label="Animación pulmonar">
                  <rect x="122" y="12" width="16" height="58" rx="6" fill="none" stroke="currentColor" stroke-width="2.5" opacity="0.55" />
                  <path d="M126 68 L96 92 M134 68 L164 92" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity="0.5" />
                  <g id="lung-lobes" transform="translate(130, 130) scale(1)">
                    <path id="lung-left" d="M-14 -48 C-54 -48 -78 -14 -78 24 C-78 52 -66 72 -42 74 C-20 76 -12 58 -12 30 Z" fill="var(--success)" fill-opacity="0.35" stroke="var(--success)" stroke-width="2.5" />
                    <path id="lung-right" d="M14 -48 C54 -48 78 -14 78 24 C78 52 66 72 42 74 C20 76 12 58 12 30 Z" fill="var(--success)" fill-opacity="0.35" stroke="var(--success)" stroke-width="2.5" />
                  </g>
                  <path id="svg-diaphragm" d="M36 218 Q130 198 224 218" fill="none" stroke="var(--chart-5)" stroke-width="4" stroke-linecap="round" />
                  <text id="svg-lung-vol" x="130" y="242" text-anchor="middle" font-size="12" fill="currentColor" class="font-mono">V(t) = 0 mL</text>
                </svg>
                <div class="w-full mt-2 grid grid-cols-2 gap-1.5 text-xs font-mono tabular-nums">
                  <div class="bg-[var(--card)] border border-[var(--card-border)] rounded p-1.5 text-center" data-tip="m_vte"><div class="text-[var(--muted-foreground)] font-sans">VT / IBW</div><div id="lung-vtkg" class="font-bold">6.7 mL/kg</div></div>
                  <div class="bg-[var(--card)] border border-[var(--card-border)] rounded p-1.5 text-center" data-tip="adv_pes"><div class="text-[var(--muted-foreground)] font-sans">PL,plat / Pes,ee</div><div id="lung-pl" class="font-bold">8.1 / 5.0</div></div>
                  <div class="bg-[var(--card)] border border-[var(--card-border)] rounded p-1.5 text-center" data-tip="p_cst"><div class="text-[var(--muted-foreground)] font-sans">Cst efectiva</div><div id="lung-ceff" class="font-bold">60 mL/cmH₂O</div></div>
                  <div class="bg-[var(--card)] border border-[var(--card-border)] rounded p-1.5 text-center" data-tip="p_shunt"><div class="text-[var(--muted-foreground)] font-sans">Shunt efectivo</div><div id="lung-shunt" class="font-bold">3.0%</div></div>
                </div>
              </div>
              <div class="md:col-span-7 space-y-2" data-tip="live_formulas">
                <div class="text-xs font-semibold text-[var(--muted-foreground)]">Inspector de Ecuaciones Fisiológicas en Vivo</div>
                <div id="live-formulas" class="space-y-2 text-xs font-mono leading-relaxed bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-3"></div>
              </div>
            </div>
          </div>
        </section>

        <!-- LIVE GASOMETRY (COLOR-ALERT PILLS) + CLINICAL TUTOR SIDE-BY-SIDE -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
          <!-- xLung-style Always-Visible Live Gasometry Card -->
          <section id="gas-live-card" class="lg:col-span-6 bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 space-y-2.5">
            <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-[var(--card-border)]">
              <div class="flex items-center gap-2 min-w-0">
                <h2 class="text-sm font-bold tracking-tight" data-tip="tab_abg">Gasometría</h2>
                <select id="sel-gas-color" class="bg-[var(--content)] text-[var(--foreground)] border border-[var(--border)] rounded-md px-2 py-0.5 text-xs font-medium cursor-pointer" data-tip="gas_color_mode">
                  <option value="color" selected>Con alerta de colores</option>
                  <option value="plain">Sin alerta de colores</option>
                </select>
              </div>
              <button id="btn-gas-toggle" class="px-2 py-0.5 text-xs font-bold rounded border border-[var(--border)] bg-[var(--content)] hover:opacity-90 cursor-pointer" title="Contraer / Expandir">−</button>
            </div>

            <div id="gas-live-body" class="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              <!-- Left column: Acid-Base -->
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2" data-tip="abg_ph">
                  <span class="font-medium text-[var(--foreground)]" data-tip="abg_ph">pH</span>
                  <span id="gl-ph" class="gas-pill gas-ok">7.40</span>
                </div>
                <div class="flex items-center justify-between gap-2" data-tip="abg_paco2">
                  <span class="font-medium text-[var(--foreground)]" data-tip="abg_paco2">PaCO₂</span>
                  <span id="gl-paco2" class="gas-pill gas-ok">38</span>
                </div>
                <div class="flex items-center justify-between gap-2" data-tip="abg_hco3">
                  <span class="font-medium text-[var(--foreground)]" data-tip="abg_hco3">HCO₃⁻</span>
                  <span id="gl-hco3" class="gas-pill gas-ok">24</span>
                </div>
                <div class="flex items-center justify-between gap-2" data-tip="abg_be">
                  <span class="font-medium text-[var(--foreground)]" data-tip="abg_be">BE</span>
                  <span id="gl-be" class="gas-pill gas-ok">0</span>
                </div>
              </div>
              <!-- Right column: Oxygenation -->
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2" data-tip="abg_pao2_alv">
                  <span class="font-medium text-[var(--foreground)]" data-tip="abg_pao2_alv">PAO₂</span>
                  <span id="gl-pao2-alv" class="gas-pill gas-ok">102</span>
                </div>
                <div class="flex items-center justify-between gap-2" data-tip="abg_pao2">
                  <span class="font-medium text-[var(--foreground)]" data-tip="abg_pao2">PaO₂</span>
                  <span id="gl-pao2" class="gas-pill gas-ok">85</span>
                </div>
                <div class="flex items-center justify-between gap-2" data-tip="abg_aa">
                  <span class="font-medium text-[var(--foreground)]" data-tip="abg_aa">D(A − a)O₂</span>
                  <span id="gl-aa" class="gas-pill gas-ok">17</span>
                </div>
                <div class="flex items-center justify-between gap-2" data-tip="abg_sao2">
                  <span class="font-medium text-[var(--foreground)]" data-tip="abg_sao2">SaO₂</span>
                  <span id="gl-sao2" class="gas-pill gas-ok">97</span>
                </div>
              </div>
            </div>
          </section>

          <!-- CLINICAL TUTOR -->
          <section class="lg:col-span-6 bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 space-y-2" data-tip="clinical_tutor">
            <div class="flex items-center justify-between gap-2">
              <h2 class="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">Tutor Clínico Didáctico en Tiempo Real</h2>
              <span id="tutor-status-pill" class="px-2 py-0.5 rounded-full text-xs font-semibold bg-[var(--content)] border border-[var(--border)]">Metas Protectoras</span>
            </div>
            <div id="tutor-messages" class="space-y-1.5 text-xs leading-relaxed"></div>
          </section>
        </div>
      </div>

      <!-- RIGHT (5/12): Live Impact Feed + Tabbed Controls -->
      <aside class="xl:col-span-5 bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 space-y-3 min-w-0">
        <div class="flex items-center gap-1.5 pb-2 border-b border-[var(--card-border)] overflow-x-auto whitespace-nowrap">
          <button class="tab-btn px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-panel="vent" data-active="true" data-tip="pan_vent">1. Ventilador</button>
          <button class="tab-btn px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-panel="patient" data-active="false" data-tip="pan_patient">2. Paciente y Perturb.</button>
          <button class="tab-btn px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-panel="mech" data-active="false" data-tip="pan_mech">3. Poder, Destete y Alarmas</button>
        </div>

        <!-- LIVE REAL-TIME CHANGE IMPACT FEED (ALWAYS VISIBLE IN PARALLEL!) -->
        <div id="live-change-feed" class="rounded-xl border border-[var(--primary)] bg-[var(--content)] p-2.5 space-y-1.5" data-tip="live_feed">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[0.78rem] font-extrabold uppercase tracking-wide text-[var(--primary)]">⚡ Efecto de tu cambio (en vivo)</span>
            <span id="feed-action-pill" class="px-2 py-0.5 rounded-full text-[0.75rem] font-mono font-bold bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)]">Listo · mueve un control</span>
          </div>
          <div id="feed-list" class="space-y-1 text-[0.81rem] leading-snug text-[var(--foreground)]">
            <div>Mueve cualquier perilla (<strong>PEEP</strong>, <strong>VT</strong>, <strong>FR</strong>, <strong>FiO₂</strong>, <strong>Modo</strong>, <strong>Prono</strong> o <strong>Bolo 500 mL</strong>) y aquí verás al instante en orden qué sube, qué baja y qué tarjetas del monitor superior se iluminan.</div>
          </div>
        </div>

        <!-- PANEL 1: VENTILATOR -->
        <div id="panel-vent" class="space-y-3">
          <div id="mode-summary-banner" class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2.5 text-xs"></div>

          <div class="space-y-2.5">
            <!-- VCV & PRVC: Volume -->
            <div class="ctrl-row" data-modes="VCV PRVC" data-tip="v_vt">
              <div class="flex justify-between text-xs mb-0.5">
                <label for="in-volume" class="font-medium" data-tip="v_vt">Volumen Corriente Objetivo (VT)</label>
                <span class="font-mono tabular-nums font-semibold"><span id="val-volume">500</span> mL <span id="val-volume-kg" class="text-[var(--muted-foreground)] font-normal">(6.7 mL/kg)</span></span>
              </div>
              <input id="in-volume" type="range" min="60" max="2000" step="10" value="500" class="w-full" />
            </div>

            <!-- VCV, PCV, PRVC: RR -->
            <div class="ctrl-row" data-modes="VCV PCV PRVC" data-tip="v_rr">
              <div class="flex justify-between text-xs mb-0.5">
                <label for="in-rr" class="font-medium" data-tip="v_rr">Frecuencia Respiratoria (FR)</label>
                <span class="font-mono tabular-nums font-semibold"><span id="val-rr">14</span> rpm</span>
              </div>
              <input id="in-rr" type="range" min="4" max="80" step="1" value="14" class="w-full" />
            </div>

            <!-- VCV: Flow -->
            <div class="ctrl-row" data-modes="VCV" data-tip="v_flow">
              <div class="flex justify-between text-xs mb-0.5">
                <label for="in-flow" class="font-medium" data-tip="v_flow">Flujo Inspiratorio Pico</label>
                <span class="font-mono tabular-nums font-semibold"><span id="val-flow">30</span> L/min</span>
              </div>
              <input id="in-flow" type="range" min="1" max="120" step="1" value="30" class="w-full" />
            </div>

            <!-- VCV: Flow wave -->
            <div class="ctrl-row" data-modes="VCV" data-tip="v_pattern">
              <div class="flex items-center justify-between gap-2 text-xs">
                <label for="in-pattern" class="font-medium" data-tip="v_pattern">Onda de Flujo</label>
                <select id="in-pattern" class="bg-[var(--content)] text-[var(--foreground)] border border-[var(--border)] rounded-lg px-2 py-1 text-xs cursor-pointer">
                  <option value="CONSTANT">Constante (Cuadrada)</option>
                  <option value="RAMP50">Desacelerante (Rampa al 50%)</option>
                  <option value="RAMP0">Desacelerante (Rampa al 0%)</option>
                </select>
              </div>
            </div>

            <!-- PCV: Delta P -->
            <div class="ctrl-row hidden" data-modes="PCV" data-tip="v_dp">
              <div class="flex justify-between text-xs mb-0.5">
                <label for="in-dp" class="font-medium" data-tip="v_dp">Presión Inspiratoria (ΔP sobre PEEP)</label>
                <span class="font-mono tabular-nums font-semibold"><span id="val-dp">10</span> cmH₂O</span>
              </div>
              <input id="in-dp" type="range" min="4" max="120" step="1" value="10" class="w-full" />
            </div>

            <!-- PRVC: Pmax ceiling -->
            <div class="ctrl-row hidden" data-modes="PRVC" data-tip="v_pmax">
              <div class="flex justify-between text-xs mb-0.5">
                <label for="in-pmax" class="font-medium" data-tip="v_pmax">Techo de Presión PRVC (Pmax)</label>
                <span class="font-mono tabular-nums font-semibold"><span id="val-pmax">35</span> cmH₂O <span id="val-prvc-now" class="text-[var(--muted-foreground)] font-normal">(ΔP auto: 10)</span></span>
              </div>
              <input id="in-pmax" type="range" min="15" max="55" step="1" value="35" class="w-full" />
            </div>

            <!-- PCV & PRVC: Ti -->
            <div class="ctrl-row hidden" data-modes="PCV PRVC" data-tip="v_ti">
              <div class="flex justify-between text-xs mb-0.5">
                <label for="in-ti" class="font-medium" data-tip="v_ti">Tiempo Inspiratorio (Ti)</label>
                <span class="font-mono tabular-nums font-semibold"><span id="val-ti">1.0</span> s</span>
              </div>
              <input id="in-ti" type="range" min="0.3" max="3.0" step="0.1" value="1.0" class="w-full" />
            </div>

            <!-- PSV: PS -->
            <div class="ctrl-row hidden" data-modes="PSV" data-tip="v_ps">
              <div class="flex justify-between text-xs mb-0.5">
                <label for="in-ps" class="font-medium" data-tip="v_ps">Presión de Soporte (PS sobre PEEP)</label>
                <span class="font-mono tabular-nums font-semibold"><span id="val-ps">10</span> cmH₂O</span>
              </div>
              <input id="in-ps" type="range" min="4" max="50" step="1" value="10" class="w-full" />
            </div>

            <!-- PCV, PRVC, PSV: Rise Time -->
            <div class="ctrl-row hidden" data-modes="PCV PRVC PSV" data-tip="v_rise">
              <div class="flex justify-between text-xs mb-0.5">
                <label for="in-rise" class="font-medium" data-tip="v_rise">Tiempo de Subida (Rise Time)</label>
                <span class="font-mono tabular-nums font-semibold"><span id="val-rise">0.10</span> s</span>
              </div>
              <input id="in-rise" type="range" min="0.01" max="0.50" step="0.01" value="0.10" class="w-full" />
            </div>

            <!-- PSV: Cycling-off -->
            <div class="ctrl-row hidden" data-modes="PSV" data-tip="v_cycle">
              <div class="flex justify-between text-xs mb-0.5">
                <label for="in-cycle" class="font-medium" data-tip="v_cycle">Ciclado por Flujo (Cycling-off / Esens)</label>
                <span class="font-mono tabular-nums font-semibold"><span id="val-cycle">25</span> % del flujo pico</span>
              </div>
              <input id="in-cycle" type="range" min="3" max="80" step="1" value="25" class="w-full" />
            </div>

            <!-- APRV Controls -->
            <div class="ctrl-row hidden space-y-2" data-modes="APRV">
              <div data-tip="v_phigh">
                <div class="flex justify-between text-xs mb-0.5"><label for="in-phigh" class="font-medium" data-tip="v_phigh">P-high (Presión Alta)</label><span class="font-mono font-semibold"><span id="val-phigh">24</span> cmH₂O</span></div>
                <input id="in-phigh" type="range" min="10" max="40" step="1" value="24" class="w-full" />
              </div>
              <div data-tip="v_plow">
                <div class="flex justify-between text-xs mb-0.5"><label for="in-plow" class="font-medium" data-tip="v_plow">P-low (Presión de Liberación)</label><span class="font-mono font-semibold"><span id="val-plow">0</span> cmH₂O</span></div>
                <input id="in-plow" type="range" min="0" max="15" step="1" value="0" class="w-full" />
              </div>
              <div class="grid grid-cols-2 gap-2">
                <div data-tip="v_thigh">
                  <div class="flex justify-between text-xs mb-0.5"><label for="in-thigh" class="font-medium" data-tip="v_thigh">T-high</label><span class="font-mono font-semibold"><span id="val-thigh">4.5</span> s</span></div>
                  <input id="in-thigh" type="range" min="1.5" max="10.0" step="0.5" value="4.5" class="w-full" />
                </div>
                <div data-tip="v_tlow">
                  <div class="flex justify-between text-xs mb-0.5"><label for="in-tlow" class="font-medium" data-tip="v_tlow">T-low</label><span class="font-mono font-semibold"><span id="val-tlow">0.50</span> s</span></div>
                  <input id="in-tlow" type="range" min="0.20" max="1.50" step="0.05" value="0.50" class="w-full" />
                </div>
              </div>
              <div id="aprv-pef-box" class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg px-2.5 py-1.5 text-xs font-mono tabular-nums flex justify-between" data-tip="v_aprv_pef">
                <span>Flujo final liberación / PEF:</span>
                <strong id="val-aprv-pef">— % (meta 50–75%)</strong>
              </div>
            </div>

            <!-- ALL EXCEPT APRV: PEEP -->
            <div class="ctrl-row" data-modes="VCV PCV PRVC PSV CPAP" data-tip="v_peep">
              <div class="flex justify-between text-xs mb-0.5">
                <label for="in-peep" class="font-medium" data-tip="v_peep">PEEP</label>
                <span class="font-mono tabular-nums font-semibold"><span id="val-peep">5</span> cmH₂O</span>
              </div>
              <input id="in-peep" type="range" min="0" max="50" step="1" value="5" class="w-full" />
            </div>

            <!-- ALL: FiO2 -->
            <div class="ctrl-row" data-modes="VCV PCV PRVC PSV CPAP APRV" data-tip="v_fio2">
              <div class="flex justify-between text-xs mb-0.5">
                <label for="in-fio2" class="font-medium" data-tip="v_fio2">FiO₂</label>
                <span class="font-mono tabular-nums font-semibold"><span id="val-fio2">21</span> %</span>
              </div>
              <input id="in-fio2" type="range" min="21" max="100" step="1" value="21" class="w-full" />
            </div>

            <!-- VCV, PCV, PRVC, PSV, CPAP: Insp Pause -->
            <div class="ctrl-row" data-modes="VCV PCV PRVC PSV CPAP" data-tip="v_ipause">
              <div class="flex justify-between text-xs mb-0.5">
                <label for="in-ipause" class="font-medium" data-tip="v_ipause">Pausa Inspiratoria Sostenida</label>
                <span class="font-mono tabular-nums font-semibold"><span id="val-ipause">0.0</span> s</span>
              </div>
              <input id="in-ipause" type="range" min="0.0" max="2.0" step="0.1" value="0.0" class="w-full" />
            </div>

            <!-- Trigger -->
            <div class="ctrl-row pt-2 border-t border-[var(--card-border)] space-y-2" data-modes="VCV PCV PRVC PSV" data-tip="v_trig">
              <div class="flex items-center justify-between gap-2 text-xs">
                <span class="font-medium" data-tip="v_trig">Sensibilidad (Trigger)</span>
                <select id="in-trig-type" class="bg-[var(--content)] text-[var(--foreground)] border border-[var(--border)] rounded-lg px-2 py-1 text-xs cursor-pointer">
                  <option value="FLOW">Por Flujo (L/min)</option>
                  <option value="PRESSURE">Por Presión (cmH₂O)</option>
                </select>
              </div>
              <div id="trig-flow-wrap">
                <div class="flex justify-between text-xs mb-0.5"><span class="text-[var(--muted-foreground)]">Umbral flujo</span><span class="font-mono font-semibold"><span id="val-trig-flow">2</span> L/min</span></div>
                <input id="in-trig-flow" type="range" min="1" max="10" step="1" value="2" class="w-full" />
              </div>
              <div id="trig-press-wrap" class="hidden">
                <div class="flex justify-between text-xs mb-0.5"><span class="text-[var(--muted-foreground)]">Umbral presión</span><span class="font-mono font-semibold"><span id="val-trig-press">-2.0</span> cmH₂O</span></div>
                <input id="in-trig-press" type="range" min="-10.0" max="-0.5" step="0.5" value="-2.0" class="w-full" />
              </div>
            </div>
          </div>
        </div>

        <!-- PANEL 2: PATIENT, CHEST WALL & PERTURBATIONS -->
        <div id="panel-patient" class="hidden space-y-3">
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            <label class="space-y-1" data-tip="p_anthro"><span class="text-[var(--muted-foreground)]">Sexo</span><select id="p-sex" class="w-full bg-[var(--content)] text-[var(--foreground)] border border-[var(--border)] rounded-lg px-2 py-1 text-xs"><option value="MALE">Masculino</option><option value="FEMALE">Femenino</option></select></label>
            <label class="space-y-1" data-tip="p_anthro"><span class="text-[var(--muted-foreground)]">Edad</span><input id="p-age" type="number" min="14" max="120" value="30" class="w-full bg-[var(--content)] border border-[var(--border)] rounded-lg px-2 py-1 text-xs font-mono" /></label>
            <label class="space-y-1" data-tip="p_anthro"><span class="text-[var(--muted-foreground)]">Talla (m)</span><input id="p-height" type="number" min="0.5" max="2.5" step="0.01" value="1.80" class="w-full bg-[var(--content)] border border-[var(--border)] rounded-lg px-2 py-1 text-xs font-mono" /></label>
            <label class="space-y-1" data-tip="p_anthro"><span class="text-[var(--muted-foreground)]">Peso (kg)</span><input id="p-weight" type="number" min="30" max="200" value="80" class="w-full bg-[var(--content)] border border-[var(--border)] rounded-lg px-2 py-1 text-xs font-mono" /></label>
            <label class="space-y-1" data-tip="p_temp"><span class="text-[var(--muted-foreground)]">Temp (°C)</span><input id="p-temp" type="number" min="30" max="42" step="0.1" value="36.5" class="w-full bg-[var(--content)] border border-[var(--border)] rounded-lg px-2 py-1 text-xs font-mono" /></label>
            <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg px-2 py-1 flex flex-col justify-center font-mono tabular-nums" data-tip="p_ibw"><span class="text-[var(--muted-foreground)] font-sans">IBW / IMC</span><span id="p-ibw-bmi" class="font-semibold">75.1 · 24.7</span></div>
          </div>

          <div class="space-y-2 pt-2 border-t border-[var(--card-border)]">
            <div class="text-xs font-semibold text-[var(--muted-foreground)]">Mecánica Pulmonar y Pared Torácica (RTMaven / ICU360)</div>
            <div data-tip="p_raw"><div class="flex justify-between text-xs"><label for="p-raw" data-tip="p_raw">Resistencia Vía Aérea (Raw)</label><span class="font-mono font-semibold"><span id="val-p-raw">8</span> cmH₂O/L/s</span></div><input id="p-raw" type="range" min="2" max="50" step="1" value="8" class="w-full" /></div>
            <div data-tip="p_cst"><div class="flex justify-between text-xs"><label for="p-cst" data-tip="p_cst">Distensibilidad Sist. Resp. (Cst)</label><span class="font-mono font-semibold"><span id="val-p-cst">60</span> mL/cmH₂O</span></div><input id="p-cst" type="range" min="5" max="200" step="1" value="60" class="w-full" /></div>
            <div class="grid grid-cols-2 gap-2">
              <div data-tip="p_ccw"><div class="flex justify-between text-xs"><label for="p-ccw" data-tip="p_ccw">Pared Ccw</label><span class="font-mono font-semibold"><span id="val-p-ccw">160</span> mL/cmH₂O</span></div><input id="p-ccw" type="range" min="55" max="300" step="5" value="160" class="w-full" /></div>
              <div data-tip="p_pes0"><div class="flex justify-between text-xs"><label for="p-pes0" data-tip="p_pes0">Pes basal</label><span class="font-mono font-semibold"><span id="val-p-pes0">5</span> cmH₂O</span></div><input id="p-pes0" type="range" min="0" max="24" step="1" value="5" class="w-full" /></div>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div data-tip="p_vd"><div class="flex justify-between text-xs"><label for="p-vd" data-tip="p_vd">VD / VT</label><span class="font-mono font-semibold" id="val-p-vd">0.26</span></div><input id="p-vd" type="range" min="0.20" max="0.80" step="0.01" value="0.26" class="w-full" /></div>
              <div data-tip="p_vda"><div class="flex justify-between text-xs"><label for="p-vda" data-tip="p_vda">VDA / VT</label><span class="font-mono font-semibold" id="val-p-vda">0.06</span></div><input id="p-vda" type="range" min="0.02" max="0.26" step="0.01" value="0.06" class="w-full" /></div>
            </div>
            <div data-tip="p_shunt"><div class="flex justify-between text-xs"><label for="p-shunt" data-tip="p_shunt">Shunt Basal (Qs/Qt)</label><span class="font-mono font-semibold"><span id="val-p-shunt">3</span> %</span></div><input id="p-shunt" type="range" min="1" max="80" step="1" value="3" class="w-full" /></div>
          </div>

          <div class="space-y-2 pt-2 border-t border-[var(--card-border)]">
            <div class="text-xs font-semibold text-[var(--muted-foreground)]">Esfuerzo Muscular (Drive Neural) y Perturbaciones (VentSim)</div>
            <div data-tip="p_pmus"><div class="flex justify-between text-xs"><label for="p-pmus" data-tip="p_pmus">Presión Muscular (Pmus)</label><span class="font-mono font-semibold"><span id="val-p-pmus">0</span> cmH₂O</span></div><input id="p-pmus" type="range" min="0" max="50" step="1" value="0" class="w-full" /></div>
            <div class="grid grid-cols-2 gap-2">
              <div data-tip="p_nrr"><div class="flex justify-between text-xs"><label for="p-nrr" data-tip="p_nrr">FR Neural</label><span class="font-mono font-semibold"><span id="val-p-nrr">0</span> rpm</span></div><input id="p-nrr" type="range" min="0" max="80" step="1" value="0" class="w-full" /></div>
              <div data-tip="p_dur"><div class="flex justify-between text-xs"><label for="p-dur" data-tip="p_dur">Duración (Tmus)</label><span class="font-mono font-semibold"><span id="val-p-dur">0.0</span> s</span></div><input id="p-dur" type="range" min="0.0" max="6.0" step="0.1" value="0.0" class="w-full" /></div>
            </div>
            <div class="grid grid-cols-2 gap-2 items-center">
              <div data-tip="p_leak"><div class="flex justify-between text-xs"><label for="p-leak" data-tip="p_leak">Fuga Circuito</label><span class="font-mono font-semibold"><span id="val-p-leak">0</span> %</span></div><input id="p-leak" type="range" min="0" max="50" step="5" value="0" class="w-full" /></div>
              <label class="flex items-center gap-2 text-xs pt-2 cursor-pointer" data-tip="p_secr"><input id="p-secretions" type="checkbox" class="accent-[var(--primary)]" /> Secreciones (diente sierra)</label>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--card-border)] text-xs">
            <label class="space-y-1" data-tip="p_peep_resp"><span class="text-[var(--muted-foreground)]">Respuesta PEEP</span><select id="p-peep-resp" class="w-full bg-[var(--content)] border border-[var(--border)] rounded-lg px-2 py-1 text-xs"><option value="OFF">OFF</option><option value="SHUNT">Shunt</option><option value="COMPLIANCE">Compliance</option><option value="BOTH">Ambos</option></select></label>
            <label class="space-y-1" data-tip="p_pos"><span class="text-[var(--muted-foreground)]">Posición</span><select id="p-position" class="w-full bg-[var(--content)] border border-[var(--border)] rounded-lg px-2 py-1 text-xs"><option value="SUPINE">Supino</option><option value="PRONE">Prono</option></select></label>
            <label class="space-y-1" data-tip="p_alt"><span class="text-[var(--muted-foreground)]">Altitud (PB)</span><select id="p-altitude" class="w-full bg-[var(--content)] border border-[var(--border)] rounded-lg px-2 py-1 text-xs"><option value="0">Nivel Mar (760)</option><option value="760">São Paulo (695)</option><option value="1600">Denver (628)</option><option value="2500">Avión (560)</option><option value="3640">La Paz (488)</option><option value="-394">Mar Muerto (796)</option></select></label>
            <label class="space-y-1" data-tip="p_metab"><span class="text-[var(--muted-foreground)]">Metabólico (BE)</span><select id="p-metabolic" class="w-full bg-[var(--content)] border border-[var(--border)] rounded-lg px-2 py-1 text-xs"><option value="0">Neutro (0)</option><option value="-5">Acid. Leve (-5)</option><option value="-10">Acid. Mod (-10)</option><option value="-16">Acid. Sev (-16)</option><option value="5">Alcal. Leve (+5)</option><option value="10">Alcal. Mod (+10)</option><option value="16">Alcal. Sev (+16)</option></select></label>
          </div>

          <div class="pt-2 border-t border-[var(--card-border)] flex flex-wrap items-center justify-between gap-2 text-xs" data-tip="p_cisa">
            <div class="flex items-center gap-1.5">
              <span class="font-semibold">Xpharma Cisatracurio:</span>
              <input id="p-cisa-dose" type="number" min="2" max="30" value="15" class="w-12 bg-[var(--content)] border border-[var(--border)] rounded px-1.5 py-0.5 font-mono" /> mg
            </div>
            <button id="btn-cisa" class="px-2.5 py-1 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] font-medium cursor-pointer hover:opacity-90" data-tip="p_cisa">Bolo NMBA</button>
          </div>
        </div>

        <!-- PANEL 3: POWER LEDGER, WEANING & ALARMS -->
        <div id="panel-mech" class="hidden space-y-3">
          <div class="text-xs font-semibold text-[var(--muted-foreground)]">Libro Contable de Poder Mecánico (5 Componentes · SMV Vento)</div>
          <div class="grid grid-cols-3 gap-1.5 text-xs font-mono tabular-nums">
            <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2" data-tip="adv_mp"><div class="text-[var(--muted-foreground)] font-sans">MP Total</div><div id="adv-mp" class="font-bold text-sm">8.8 J/m</div></div>
            <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2" data-tip="adv_mp_el"><div class="text-[var(--muted-foreground)] font-sans">Estático / Tidal</div><div id="adv-mp-el" class="font-bold text-xs">3.4 / 2.8</div></div>
            <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2" data-tip="adv_mp_res"><div class="text-[var(--muted-foreground)] font-sans">Res / PL (J/m)</div><div id="adv-mp-res" class="font-bold text-xs">1.4 / 1.8</div></div>
          </div>

          <div class="text-xs font-semibold text-[var(--muted-foreground)]">Mecánica, Destete y Cardiopulmonar</div>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs font-mono tabular-nums">
            <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2" data-tip="adv_tau"><div class="text-[var(--muted-foreground)] font-sans">τ (R·C) / Pres</div><div id="adv-tau" class="font-bold text-xs">0.48s · 4.0</div></div>
            <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2" data-tip="adv_pes"><div class="text-[var(--muted-foreground)] font-sans">Pes,ee / PL,plat</div><div id="adv-pes" class="font-bold text-xs">5.0 / 8.1</div></div>
            <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2" data-tip="adv_leak"><div class="text-[var(--muted-foreground)] font-sans">VTi / Fuga</div><div id="adv-leak" class="font-bold text-xs">500 · 0%</div></div>
            <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2" data-tip="adv_p01"><div class="text-[var(--muted-foreground)] font-sans">P0.1 / RSBI</div><div id="adv-p01" class="font-bold text-xs">0.0 · 28</div></div>
            <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2" data-tip="adv_wob"><div class="text-[var(--muted-foreground)] font-sans">WOB / PTP</div><div id="adv-wob" class="font-bold text-xs">0.00 · 0</div></div>
            <div class="bg-[var(--content)] border border-[var(--card-border)] rounded-lg p-2" data-tip="adv_fluids"><div class="text-[var(--muted-foreground)] font-sans">Bolos fluidos</div><div id="adv-fluids" class="font-bold text-xs">0 (0 mL)</div></div>
          </div>

          <div class="pt-2 border-t border-[var(--card-border)] space-y-2" data-tip="adv_alarms">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-[var(--muted-foreground)]">Límites de Alarmas</span>
              <button id="btn-export-xlg" class="px-2 py-1 text-xs rounded border border-[var(--border)] bg-[var(--content)] hover:opacity-90 cursor-pointer" data-tip="btn_export">Exportar (.json)</button>
            </div>
            <div class="grid grid-cols-2 gap-1.5 text-xs">
              <div class="flex items-center justify-between bg-[var(--content)] border border-[var(--card-border)] rounded px-2 py-1"><span>Vol</span><span class="font-mono"><input id="al-vol-min" type="number" value="200" class="w-11 bg-[var(--card)] border border-[var(--border)] rounded px-1" />–<input id="al-vol-max" type="number" value="900" class="w-11 bg-[var(--card)] border border-[var(--border)] rounded px-1" /></span></div>
              <div class="flex items-center justify-between bg-[var(--content)] border border-[var(--card-border)] rounded px-2 py-1"><span>Pva</span><span class="font-mono"><input id="al-p-min" type="number" value="2" class="w-10 bg-[var(--card)] border border-[var(--border)] rounded px-1" />–<input id="al-p-max" type="number" value="40" class="w-10 bg-[var(--card)] border border-[var(--border)] rounded px-1" /></span></div>
              <div class="flex items-center justify-between bg-[var(--content)] border border-[var(--card-border)] rounded px-2 py-1"><span>f</span><span class="font-mono"><input id="al-f-min" type="number" value="4" class="w-10 bg-[var(--card)] border border-[var(--border)] rounded px-1" />–<input id="al-f-max" type="number" value="35" class="w-10 bg-[var(--card)] border border-[var(--border)] rounded px-1" /></span></div>
              <div class="flex items-center justify-between bg-[var(--content)] border border-[var(--card-border)] rounded px-2 py-1"><span>SpO₂</span><span class="font-mono"><input id="al-spo2-min" type="number" value="90" class="w-10 bg-[var(--card)] border border-[var(--border)] rounded px-1" />–<input id="al-spo2-max" type="number" value="100" class="w-10 bg-[var(--card)] border border-[var(--border)] rounded px-1" /></span></div>
              <div class="flex items-center justify-between bg-[var(--content)] border border-[var(--card-border)] rounded px-2 py-1"><span>EtCO₂</span><span class="font-mono"><input id="al-et-min" type="number" value="20" class="w-10 bg-[var(--card)] border border-[var(--border)] rounded px-1" />–<input id="al-et-max" type="number" value="50" class="w-10 bg-[var(--card)] border border-[var(--border)] rounded px-1" /></span></div>
              <div class="flex items-center justify-between bg-[var(--content)] border border-[var(--card-border)] rounded px-2 py-1"><span>MAP mín</span><span class="font-mono"><input id="al-map-min" type="number" value="65" class="w-12 bg-[var(--card)] border border-[var(--border)] rounded px-1" /> mmHg</span></div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>

  <!-- FLOATING HOVER POPOVER (STARTS WITH SIGLA!) -->
  <div id="hover-popover" class="hidden">
    <div class="flex items-center gap-1.5 mb-1">
      <span id="hp-sigla" class="px-1.5 py-0.5 rounded font-mono text-[0.75rem] font-extrabold bg-[var(--primary)] text-[var(--primary-foreground)] shrink-0"></span>
      <span id="hp-title" class="text-[0.81rem] font-bold text-[var(--primary)] leading-tight"></span>
    </div>
    <div id="hp-body" class="text-[0.78rem] leading-snug text-[var(--foreground)]"></div>
  </div>

<script>
(() => {
  const CLINICAL_PRESETS = {
    normal_no_effort:      { sex: 'MALE',   age: 30, height: 1.80, weight: 80,  temp: 36.5, raw: 8,  cst: 60,  ccw: 160, pes0: 5,  vda: 0.06, vd: 0.26, shunt: 3,  pmus: 0,  nrr: 0,  dur: 0.0, leak: 0, secr: false, peepResp: 'OFF',  pos: 'SUPINE', metabolic: 0, alt: 0 },
    normal_effort:         { sex: 'MALE',   age: 30, height: 1.80, weight: 80,  temp: 36.5, raw: 8,  cst: 60,  ccw: 160, pes0: 5,  vda: 0.05, vd: 0.26, shunt: 3,  pmus: 6,  nrr: 15, dur: 0.5, leak: 0, secr: false, peepResp: 'OFF',  pos: 'SUPINE', metabolic: 0, alt: 0 },
    normal_low_effort:     { sex: 'MALE',   age: 30, height: 1.80, weight: 80,  temp: 36.5, raw: 8,  cst: 60,  ccw: 160, pes0: 5,  vda: 0.05, vd: 0.26, shunt: 3,  pmus: 2,  nrr: 18, dur: 0.5, leak: 0, secr: false, peepResp: 'OFF',  pos: 'SUPINE', metabolic: 0, alt: 0 },
    normal_intense_effort: { sex: 'MALE',   age: 30, height: 1.80, weight: 80,  temp: 36.5, raw: 8,  cst: 60,  ccw: 160, pes0: 5,  vda: 0.05, vd: 0.26, shunt: 3,  pmus: 16, nrr: 18, dur: 0.7, leak: 0, secr: false, peepResp: 'OFF',  pos: 'SUPINE', metabolic: 0, alt: 0 },
    copd:                  { sex: 'MALE',   age: 65, height: 1.65, weight: 70,  temp: 36.5, raw: 25, cst: 100, ccw: 160, pes0: 5,  vda: 0.09, vd: 0.45, shunt: 7,  pmus: 0,  nrr: 0,  dur: 0.0, leak: 0, secr: false, peepResp: 'OFF',  pos: 'SUPINE', metabolic: 0, alt: 0 },
    asthma:                { sex: 'FEMALE', age: 35, height: 1.65, weight: 70,  temp: 36.5, raw: 30, cst: 40,  ccw: 160, pes0: 5,  vda: 0.08, vd: 0.40, shunt: 20, pmus: 0,  nrr: 0,  dur: 0.0, leak: 0, secr: false, peepResp: 'OFF',  pos: 'SUPINE', metabolic: 0, alt: 0 },
    mild_ards:             { sex: 'FEMALE', age: 55, height: 1.65, weight: 70,  temp: 36.5, raw: 15, cst: 30,  ccw: 150, pes0: 7,  vda: 0.06, vd: 0.30, shunt: 15, pmus: 0,  nrr: 0,  dur: 0.0, leak: 0, secr: false, peepResp: 'BOTH', pos: 'SUPINE', metabolic: 0, alt: 0 },
    moderate_ards:         { sex: 'FEMALE', age: 55, height: 1.65, weight: 70,  temp: 36.5, raw: 15, cst: 25,  ccw: 150, pes0: 8,  vda: 0.07, vd: 0.35, shunt: 25, pmus: 0,  nrr: 0,  dur: 0.0, leak: 0, secr: false, peepResp: 'BOTH', pos: 'SUPINE', metabolic: 0, alt: 0 },
    severe_ards:           { sex: 'FEMALE', age: 55, height: 1.65, weight: 70,  temp: 36.5, raw: 15, cst: 20,  ccw: 150, pes0: 9,  vda: 0.08, vd: 0.40, shunt: 40, pmus: 0,  nrr: 0,  dur: 0.0, leak: 0, secr: false, peepResp: 'BOTH', pos: 'SUPINE', metabolic: 0, alt: 0 },
    covid_initial:         { sex: 'MALE',   age: 60, height: 1.70, weight: 75,  temp: 37.8, raw: 10, cst: 50,  ccw: 160, pes0: 6,  vda: 0.07, vd: 0.35, shunt: 20, pmus: 0,  nrr: 0,  dur: 0.0, leak: 0, secr: false, peepResp: 'SHUNT',pos: 'SUPINE', metabolic: 0, alt: 0 },
    covid_ards:            { sex: 'MALE',   age: 60, height: 1.70, weight: 75,  temp: 37.8, raw: 15, cst: 25,  ccw: 150, pes0: 8,  vda: 0.08, vd: 0.40, shunt: 35, pmus: 0,  nrr: 0,  dur: 0.0, leak: 0, secr: false, peepResp: 'BOTH', pos: 'SUPINE', metabolic: 0, alt: 0 },
    obesity:               { sex: 'MALE',   age: 48, height: 1.75, weight: 135, temp: 36.5, raw: 12, cst: 35,  ccw: 75,  pes0: 16, vda: 0.06, vd: 0.32, shunt: 14, pmus: 0,  nrr: 0,  dur: 0.0, leak: 0, secr: false, peepResp: 'BOTH', pos: 'SUPINE', metabolic: 0, alt: 0 }
  };

  const ASYNC_SCENARIOS = {
    ineffective: {
      title: 'Esfuerzos Inefectivos Simples',
      note: 'EPOC con Auto-PEEP elevada y esfuerzo débil (Pmus 5) que no vence Auto-PEEP + sensibilidad. Reduzca FR/Auto-PEEP y ajuste PEEP externa.',
      patient: { ...CLINICAL_PRESETS.copd, pmus: 5, nrr: 22, dur: 0.6 },
      vent: { mode: 'VCV', volume: 520, rr: 18, flow: 30, pattern: 'CONSTANT', peep: 4, fio2: 30, ipause: 0.0, trigType: 'PRESSURE', trigPress: -2.5, trigFlow: 3 }
    },
    flow_starvation: {
      title: 'Hambre de Flujo en VCV',
      note: 'Pmus alta (18) frente a flujo constante bajo (24 L/min) genera concavidad ("mordida") en Paw(t). Suba el flujo o cambie a PCV/PSV.',
      patient: { ...CLINICAL_PRESETS.normal_intense_effort, pmus: 18, nrr: 18, dur: 0.8 },
      vent: { mode: 'VCV', volume: 480, rr: 14, flow: 24, pattern: 'CONSTANT', peep: 5, fio2: 30, ipause: 0.0, trigType: 'FLOW', trigFlow: 2 }
    },
    double_trigger: {
      title: 'Doble Disparo (Breath Stacking) en VCV',
      note: 'Ti del ventilador (~0.45 s) < Tmus (1.1 s) dispara un 2.º ciclo inmediato apilando volumen. Prolongue Ti o ajuste sedación.',
      patient: { ...CLINICAL_PRESETS.mild_ards, pmus: 15, nrr: 16, dur: 1.1 },
      vent: { mode: 'VCV', volume: 340, rr: 14, flow: 48, pattern: 'CONSTANT', peep: 8, fio2: 40, ipause: 0.0, trigType: 'FLOW', trigFlow: 1 }
    },
    late_cycling_copd: {
      title: 'Ciclado Tardío + Esfuerzos Inefectivos (EPOC PSV)',
      note: 'En EPOC (τ = 2.5 s) con Cycling-off al 15%, la inspiración se prolonga tras acabar Tmus. Suba Cycling-off a 40–55% y baje PS.',
      patient: { ...CLINICAL_PRESETS.copd, pmus: 8, nrr: 20, dur: 0.6 },
      vent: { mode: 'PSV', ps: 18, rise: 0.10, cycle: 15, peep: 5, fio2: 30, ipause: 0.0, trigType: 'FLOW', trigFlow: 2 }
    },
    early_cycling_pcv: {
      title: 'Ciclado Precoz en PCV',
      note: 'Ti corto (0.5 s) frente a Tmus (1.0 s) deforma el inicio de la espiración con riesgo de doble disparo. Prolongue Ti a 0.9–1.1 s.',
      patient: { ...CLINICAL_PRESETS.normal_effort, pmus: 14, nrr: 16, dur: 1.0 },
      vent: { mode: 'PCV', dp: 12, rr: 14, ti: 0.5, rise: 0.08, peep: 5, fio2: 25, ipause: 0.0, trigType: 'FLOW', trigFlow: 2 }
    }
  };

  const MODE_DESCRIPTIONS = {
    VCV:  '<strong>A/C VCV:</strong> Garantiza V<sub>T</sub> y V<sub>E</sub>; P<sub>pico</sub>/P<sub>plat</sub> dependen de R<sub>aw</sub> y C<sub>st</sub>.',
    PCV:  '<strong>A/C PCV:</strong> Presión constante (PEEP + ΔP) durante T<sub>i</sub>; flujo desacelerante; V<sub>T</sub> cae si empeora C<sub>st</sub> o R<sub>aw</sub>.',
    PRVC: '<strong>PRVC (PC-CMVa adaptativo):</strong> Presión controlada con flujo desacelerante que <strong>autoajusta ΔP ciclo a ciclo</strong> para alcanzar el V<sub>T</sub> objetivo respetando Pmax.',
    PSV:  '<strong>PSV:</strong> Espontáneo disparado por el paciente (requiere P<sub>mus</sub> &gt; 0) y ciclado por flujo (% flujo pico).',
    CPAP: '<strong>CPAP:</strong> Presión positiva continua sin asistencia inspiratoria; ventilación 100% espontánea.',
    APRV: '<strong>APRV (PC-IMVs,s):</strong> CPAP bifásica de alta P<sub>media</sub> (P-high durante T-high) con liberaciones breves a P-low (T-low). Meta: flujo final 50–75% del PEF.'
  };

  const state = {
    running: true, view: 'waveforms', panel: 'vent', timeScale: 15, activeAsync: 'none',
    overlays: { palv: true, pes: false, pmus: true, capno: true, zone: 'standard' },
    vent: {
      mode: 'VCV', volume: 500, rr: 14, flow: 30, pattern: 'CONSTANT',
      dp: 10, pmax: 35, prvcDp: 10, ti: 1.0, rise: 0.10, ps: 10, cycle: 25,
      phigh: 24, plow: 0, thigh: 4.5, tlow: 0.50,
      peep: 5, fio2: 21, ipause: 0.0, trigType: 'FLOW', trigFlow: 2, trigPress: -2.0
    },
    patient: { ...CLINICAL_PRESETS.normal_no_effort },
    pharma: { active: false, blockade: 0, timer: 0, duration: 0, dose: 0 },
    fluids: { boluses: 0, preloadBoost: 0 },
    maneuver: { inspHoldRequest: false, inspHoldTimer: 0, expHoldRequest: false, expHoldTimer: 0 },
    alarms: { volMin: 200, volMax: 900, pMin: 2, pMax: 40, fMin: 4, fMax: 35, apnea: 15, spo2Min: 90, spo2Max: 100, etMin: 20, etMax: 50, mapMin: 65 }
  };

  const DT = 0.005, MAX_SAMPLES = 32 * 200;
  const sim = {
    t: 0, phase: 'EXP', phaseTime: 0, breathTime: 0,
    volAbs: 0, volBreathStart: 0, volDeliveredInsp: 0, volExpired: 0, volLeakInsp: 0,
    flow: 0, paw: 5, palv: 5, pes: 5, pl: 0, pmus: 0, capno: 0,
    peakInspFlow: 0, peakExpFlow: 0, aprvEndFlowPct: 60,
    breathPeakP: 5, breathPlatP: null, breathPeepTot: 5, breathPmeanSum: 0, breathPmeanCount: 0,
    breathWobSum: 0, breathPtpSum: 0, breathTi: 1.0, breathTe: 3.28, breathTtot: 4.28,
    ineffectiveCount: 0, doubleTrigCount: 0, lateCycleDetected: false, flowStarveDetected: false, earlyCycleDetected: false,
    neuralTimer: 0, neuralEffortTriggered: false, neuralActive: false, neuralPhaseT: 0, prevBreathEndT: -10, apneaSeconds: 0,
    metrics: {
      ppeak: 17.3, pplat: 13.3, pmean: 7.2, peeptot: 5.0, autopeep: 0.0, dp: 8.3,
      pesEe: 5.0, plPlat: 8.1,
      vti: 500, vte: 500, leakPct: 0, vtKg: 6.7, rr: 14, ve: 7.0, va: 5.18,
      ti: 1.0, te: 3.29, ttot: 4.29, ieStr: '1:3.3', tau: 0.48,
      mp: 8.8, mpStatic: 3.4, mpTidal: 2.8, mpRes: 1.4, mpPl: 1.8,
      p01: 0, wob: 0, ptp: 0, rsbi: 28,
      ph: 7.40, paco2: 38.0, hco3: 23.5, be: 0.0, pao2: 85.4, sao2: 96.8, spo2: 97,
      pf: 407, etco2: 36.0, paEt: 2.0, pAO2: 102.0, aaGrad: 16.6,
      hr: 75, co: 4.9, map: 84,
      vco2: 228, pb: 760, ceff: 60, shuntEff: 3.0, vdEff: 0.26, ibw: 75.1, bmi: 24.7
    },
    breathLog: [], history: [], currentLoop: [], lastLoop: []
  };

  function calcIBW(sex, hM) { return Math.max(25, (sex === 'MALE' ? 50.0 : 45.5) + 0.91 * (hM * 100 - 152.4)); }
  function baroP(alt) { return 760.0 * Math.pow(1.0 - 2.25577e-5 * alt, 5.25588); }
  function pH2O(tC) { return 47.0 * Math.exp(0.056 * (tC - 37.0)); }
  function sao2FromPao2(pao2, ph, paco2, tC) {
    if (pao2 <= 0.1) return 0;
    const ls = 0.024 * (37 - tC) + 0.48 * (ph - 7.40) + 0.06 * (Math.log10(40) - Math.log10(Math.max(10, paco2)));
    const ps = pao2 * Math.pow(10, ls);
    return Math.max(0, Math.min(1, 1.0 / (23400.0 / (ps * ps * ps + 150 * ps) + 1.0)));
  }
  function solveAcidBase(paco2, be) {
    const beta = 14.0;
    let lo = 6.5, hi = 7.9;
    for (let i = 0; i < 40; i++) {
      const ph = 0.5 * (lo + hi);
      if (0.0301 * paco2 * Math.pow(10, ph - 6.1) < 24.0 + be - beta * (ph - 7.40)) lo = ph; else hi = ph;
    }
    const ph = 0.5 * (lo + hi);
    return { ph, hco3: 0.0301 * paco2 * Math.pow(10, ph - 6.1) };
  }
  function getEffectiveLungProps() {
    const p = state.patient;
    const baseP = state.vent.mode === 'APRV' ? state.vent.phigh * 0.65 : state.vent.peep;
    let ceff = p.cst, shuntEff = p.shunt, vdEff = p.vd;
    if (p.peepResp !== 'OFF') {
      const opt = Math.min(18, Math.max(6, 5 + p.shunt * 0.25));
      const d = baseP - opt;
      const gain = Math.exp(-(d * d) / 55.0) - Math.exp(-((5 - opt) * (5 - opt)) / 55.0);
      if (p.peepResp === 'SHUNT' || p.peepResp === 'BOTH') shuntEff = Math.max(2, p.shunt * (1 - 0.42 * gain));
      if (p.peepResp === 'COMPLIANCE' || p.peepResp === 'BOTH') {
        const od = baseP > opt + 5 ? Math.min(0.45, (baseP - (opt + 5)) * 0.032) : 0;
        ceff = Math.max(5, p.cst * (1 + 0.28 * gain - od));
      }
      if (baseP > opt + 6) vdEff = Math.min(0.80, p.vd + (baseP - (opt + 6)) * 0.012);
    }
    if (p.pos === 'PRONE' && p.shunt >= 10) { shuntEff = Math.max(2, shuntEff * 0.72); ceff *= 1.08; }
    return { ceff, shuntEff, vdEff };
  }

  function updateGasAndHemodynamics(alpha = 0.18) {
    const p = state.patient, v = state.vent, m = sim.metrics;
    const { ceff, shuntEff, vdEff } = getEffectiveLungProps();
    const ibw = calcIBW(p.sex, p.height);
    const bmi = p.weight / (p.height * p.height);

    // Cardiopulmonary Coupling (CANVENT / VentSim / Pulse)
    // High intrathoracic pressure (Pmean + 0.5*Auto-PEEP) compresses venous return -> drops CO & MAP; fluid boluses restore preload
    const itpExcess = Math.max(0, (m.pmean + 0.5 * m.autopeep) - 7.5);
    const baseCO = 5.0 * Math.pow(p.weight / 75.0, 0.45);
    const preloadEffect = Math.min(1.8, state.fluids.preloadBoost);
    const targetCO = Math.max(2.0, Math.min(7.5, baseCO * (1.0 - Math.min(0.42, itpExcess * 0.024)) + preloadEffect * 0.45));
    const targetMAP = Math.max(40, Math.min(120, (targetCO / baseCO) * 85.0 + preloadEffect * 4.0));

    const ve = Math.max(0.4, m.ve);
    const va = Math.max(0.25, ve * (1.0 - vdEff));
    const vco2 = 225.0 * Math.pow(p.weight / 75.0, 0.35) * Math.pow(1.07, p.temp - 36.5);
    const rq = 0.80, vo2 = vco2 / rq;
    const targetPaCO2 = Math.min(130, Math.max(12, (0.863 * vco2) / va));
    const { ph: targetPH, hco3: targetHCO3 } = solveAcidBase(targetPaCO2, p.metabolic);
    const vdAlv = Math.max(0, vdEff - p.vda);
    const targetPaEt = targetPaCO2 * (vdAlv * 0.255);
    const targetEtCO2 = Math.max(5, targetPaCO2 - targetPaEt);

    const pb = baroP(p.alt), ph2o = pH2O(p.temp), fio2 = v.fio2 / 100.0;
    const targetPAO2 = Math.max(12, fio2 * (pb - ph2o) - targetPaCO2 / rq);
    const hb = 14.0;
    const pCo2Ideal = Math.max(12, targetPAO2 - (2.0 + 0.22 * p.age) * (0.21 / Math.max(0.21, fio2)));
    const ccO2 = 1.34 * hb * sao2FromPao2(pCo2Ideal, targetPH, targetPaCO2, p.temp) + 0.0031 * pCo2Ideal;
    const avDiff = vo2 / (targetCO * 10.0);
    const qsQt = Math.min(0.82, Math.max(0.01, shuntEff / 100.0));
    const caO2 = Math.max(2.0, ccO2 - (qsQt / Math.max(0.08, 1.0 - qsQt)) * (avDiff * 1.18));

    let lo = 1.0, hi = 680.0;
    for (let i = 0; i < 42; i++) {
      const mid = 0.5 * (lo + hi);
      if (1.34 * hb * sao2FromPao2(mid, targetPH, targetPaCO2, p.temp) + 0.0031 * mid < caO2) lo = mid; else hi = mid;
    }
    const targetPaO2 = 0.5 * (lo + hi);
    const targetSaO2 = sao2FromPao2(targetPaO2, targetPH, targetPaCO2, p.temp) * 100.0;

    // Baroreflex + hypoxemia + CO2 + WOB Heart Rate
    const baroHR = Math.max(0, 82 - targetMAP) * 0.8;
    const targetHR = Math.min(165, Math.max(48, 72 + baroHR + Math.max(0, 96 - targetSaO2) * 1.1 + Math.max(0, targetPaCO2 - 42) * 0.3 + m.wob * 12));

    const lerp = (a, b) => a + alpha * (b - a);
    m.co = lerp(m.co, targetCO); m.map = lerp(m.map, targetMAP); m.hr = lerp(m.hr, targetHR);
    m.paco2 = lerp(m.paco2, targetPaCO2); m.ph = lerp(m.ph, targetPH); m.hco3 = lerp(m.hco3, targetHCO3);
    m.be = p.metabolic; m.pao2 = lerp(m.pao2, targetPaO2); m.sao2 = lerp(m.sao2, targetSaO2); m.spo2 = Math.round(m.sao2);
    m.pf = m.pao2 / fio2; m.etco2 = lerp(m.etco2, targetEtCO2); m.paEt = lerp(m.paEt, targetPaEt);
    m.pAO2 = targetPAO2; m.aaGrad = Math.max(0, targetPAO2 - m.pao2);
    m.vco2 = vco2; m.pb = pb; m.ceff = ceff; m.shuntEff = shuntEff; m.vdEff = vdEff; m.ibw = ibw; m.bmi = bmi;
  }

  function startInspiration(isPatientTriggered) {
    const v = state.vent;
    if (isPatientTriggered && (sim.t - sim.prevBreathEndT) < 0.38) sim.doubleTrigCount = Math.min(5, sim.doubleTrigCount + 1);
    else sim.doubleTrigCount = Math.max(0, sim.doubleTrigCount - 0.35);

    if (sim.breathTime > 0.2) {
      const m = sim.metrics;
      const isStacked = isPatientTriggered && sim.volExpired < 0.06 && sim.breathTime < 0.85;
      sim.breathLog.push({ t: sim.t, dt: sim.breathTime, vti: sim.volDeliveredInsp, vte: sim.volExpired });
      while (sim.breathLog.length > 1 && (sim.t - sim.breathLog[0].t) > 12.0) sim.breathLog.shift();

      const totalDt = sim.breathLog.reduce((s, b) => s + b.dt, 0);
      const totalVte = sim.breathLog.reduce((s, b) => s + b.vte, 0);
      const breathCount = sim.breathLog.length;

      m.ttot = isStacked ? m.ttot : sim.breathTime;
      m.te = isStacked ? m.te : Math.max(0.05, sim.breathTime - sim.breathTi);
      m.ti = isStacked ? m.ti : sim.breathTi;
      m.rr = totalDt > 0.5 ? Math.min(80, (breathCount * 60.0) / totalDt) : Math.min(80, 60.0 / Math.max(0.4, sim.breathTime));
      m.vti = (sim.volDeliveredInsp + sim.volLeakInsp) * 1000;
      if (!isStacked) m.vte = sim.volExpired * 1000;
      m.leakPct = m.vti > 20 ? Math.max(0, Math.min(80, ((m.vti - m.vte) / m.vti) * 100)) : 0;
      m.ve = totalDt > 0.5 ? (totalVte * 60.0) / totalDt : (m.vte / 1000.0) * m.rr;
      m.va = m.ve * (1.0 - m.vdEff);
      m.vtKg = m.vte / Math.max(25, m.ibw);
      m.ppeak = sim.breathPeakP;
      m.pmean = sim.breathPmeanCount > 0 ? sim.breathPmeanSum / sim.breathPmeanCount : (v.mode === 'APRV' ? v.phigh : v.peep);

      const { ceff } = getEffectiveLungProps();
      const baseP = v.mode === 'APRV' ? v.plow : v.peep;
      m.pplat = sim.breathPlatP !== null ? sim.breathPlatP : baseP + (sim.volBreathStart + sim.volDeliveredInsp) / (ceff / 1000.0);
      if (!isStacked) {
        m.peeptot = sim.breathPeepTot;
        m.autopeep = Math.max(0, m.peeptot - baseP);
      }
      m.dp = Math.max(0, m.pplat - m.peeptot);
      m.pesEe = state.patient.pes0;
      const pesEi = state.patient.pes0 + (m.vte / Math.max(40, state.patient.ccw));
      m.plPlat = m.pplat - pesEi;

      const ratio = m.te / Math.max(0.05, m.ti);
      m.ieStr = ratio >= 1 ? `1:${ratio.toFixed(1)}` : `${(1 / ratio).toFixed(1)}:1`;

      // PRVC breath-by-breath adaptive pressure control!
      if (v.mode === 'PRVC' && sim.volDeliveredInsp > 0.03) {
        const targetL = v.volume / 1000.0;
        const ratioErr = targetL / sim.volDeliveredInsp;
        const maxDp = Math.max(5, v.pmax - v.peep);
        const nextDp = v.prvcDp * (1.0 + 0.65 * (ratioErr - 1.0));
        v.prvcDp = Math.max(4, Math.min(maxDp, nextDp));
      }

      // 5-Component Mechanical Power Ledger (SMV Vento + Gattinoni)
      const mv = m.ve;
      m.mpStatic = 0.098 * baseP * mv;
      m.mpTidal = 0.049 * m.dp * mv;
      m.mpRes = 0.049 * Math.max(0, m.ppeak - m.pplat) * mv;
      const deltaPl = Math.max(0, m.dp - (m.vte / Math.max(40, state.patient.ccw)));
      m.mpPl = 0.049 * deltaPl * mv;
      m.mp = Math.max(0, 0.098 * m.rr * (m.vti / 1000.0) * (m.ppeak - 0.5 * m.dp));

      m.wob = m.vti > 20 ? (0.098 * sim.breathWobSum) / (m.vti / 1000.0) : 0;
      m.ptp = sim.breathPtpSum * m.rr;
      m.rsbi = m.vte > 30 ? m.rr / (m.vte / 1000.0) : 0;

      if (sim.currentLoop.length > 15 && !isStacked) sim.lastLoop = sim.currentLoop;
      if (!isStacked) sim.currentLoop = [];
    }

    sim.phase = 'INSP_FLOW'; sim.phaseTime = 0; sim.breathTime = 0; sim.apneaSeconds = 0;
    sim.volBreathStart = sim.volAbs; sim.volDeliveredInsp = 0; sim.volExpired = 0; sim.volLeakInsp = 0;
    sim.peakInspFlow = 0; sim.peakExpFlow = 0;
    sim.breathPeakP = (v.mode === 'APRV' ? v.plow : v.peep); sim.breathPlatP = null;
    sim.breathPmeanSum = 0; sim.breathPmeanCount = 0; sim.breathWobSum = 0; sim.breathPtpSum = 0;
    sim.flowStarveDetected = false; sim.lateCycleDetected = false; sim.earlyCycleDetected = false;
  }

  function stepPhysics() {
    const v = state.vent, p = state.patient;
    const { ceff } = getEffectiveLungProps();
    const C = ceff / 1000.0, R = p.raw;
    sim.metrics.tau = R * C;

    // 1. Cisatracurium PK
    if (state.pharma.active) {
      state.pharma.timer += DT;
      const t = state.pharma.timer, dur = state.pharma.duration;
      if (t < 3.5) state.pharma.blockade = Math.min(1, t / 3.5);
      else if (t < dur) state.pharma.blockade = 1.0;
      else if (t < dur + 12) state.pharma.blockade = Math.max(0, 1.0 - (t - dur) / 12.0);
      else { state.pharma.active = false; state.pharma.blockade = 0; }
    }

    // 2. Neural Drive Pmus(t)
    const effPmus = p.pmus * (1.0 - state.pharma.blockade);
    let pmus = 0;
    if (effPmus > 0.1 && p.nrr > 0 && p.dur > 0.05) {
      const np = 60.0 / p.nrr;
      sim.neuralTimer += DT;
      if (sim.neuralTimer >= np) {
        if (!sim.neuralEffortTriggered && v.mode !== 'CPAP' && v.mode !== 'APRV') sim.ineffectiveCount = Math.min(5, sim.ineffectiveCount + 1);
        else sim.ineffectiveCount = Math.max(0, sim.ineffectiveCount - 0.4);
        sim.neuralTimer -= np; sim.neuralEffortTriggered = false; sim.neuralActive = true; sim.neuralPhaseT = 0;
      }
      if (sim.neuralActive) {
        sim.neuralPhaseT += DT;
        if (sim.neuralPhaseT <= p.dur) pmus = effPmus * Math.sin(Math.PI * Math.pow(sim.neuralPhaseT / p.dur, 0.85));
        else { sim.neuralActive = false; pmus = 0; }
      }
      const u01 = Math.min(1, 0.10 / Math.max(0.10, p.dur));
      sim.metrics.p01 = effPmus * Math.sin(Math.PI * Math.pow(u01, 0.85));
    } else {
      sim.neuralActive = false; sim.metrics.p01 = 0; sim.ineffectiveCount = 0;
    }
    sim.pmus = pmus;

    const baseP = v.mode === 'APRV' ? v.plow : v.peep;
    const Pel = baseP + sim.volAbs / C;
    const leakFrac = p.leak / 100.0;

    sim.t += DT; sim.phaseTime += DT; sim.breathTime += DT;

    // --- APRV MODE ---
    if (v.mode === 'APRV') {
      if (sim.phase === 'INSP_FLOW') {
        const ramp = Math.min(1.0, sim.phaseTime / 0.12);
        sim.paw = v.plow + (v.phigh - v.plow) * ramp;
        const lungFlow = (sim.paw + pmus - Pel) / R;
        sim.volAbs = Math.max(0, sim.volAbs + lungFlow * DT);
        sim.volDeliveredInsp += Math.max(0, lungFlow * DT);
        sim.flow = lungFlow;
        sim.palv = baseP + sim.volAbs / C - pmus;
        if (sim.phaseTime >= v.thigh) {
          sim.breathTi = sim.breathTime; sim.prevBreathEndT = sim.t;
          sim.phase = 'EXP'; sim.phaseTime = 0; sim.peakExpFlow = 0;
        }
      } else {
        sim.paw = v.plow;
        const lungFlow = (v.plow + pmus - Pel) / R;
        sim.volAbs = Math.max(0, sim.volAbs + lungFlow * DT);
        if (lungFlow < 0) {
          sim.volExpired += (-lungFlow) * DT;
          sim.peakExpFlow = Math.max(sim.peakExpFlow, -lungFlow);
        }
        sim.flow = lungFlow;
        sim.palv = baseP + sim.volAbs / C - pmus;
        sim.breathPeepTot = baseP + sim.volAbs / C;
        if (sim.phaseTime >= v.tlow) {
          sim.aprvEndFlowPct = sim.peakExpFlow > 0.05 ? Math.round((Math.max(0, -lungFlow) / sim.peakExpFlow) * 100) : 0;
          startInspiration(false);
        }
      }
      finalizeStep(C);
      return;
    }

    // --- CPAP MODE ---
    if (v.mode === 'CPAP') {
      const inHold = state.maneuver.inspHoldTimer > 0 || state.maneuver.expHoldTimer > 0;
      if (state.maneuver.inspHoldTimer > 0) state.maneuver.inspHoldTimer = Math.max(0, state.maneuver.inspHoldTimer - DT);
      if (state.maneuver.expHoldTimer > 0) state.maneuver.expHoldTimer = Math.max(0, state.maneuver.expHoldTimer - DT);
      if (inHold) { sim.flow = 0; sim.paw = Pel - pmus; sim.breathPeepTot = Pel; }
      else {
        sim.paw = v.peep;
        sim.flow = (sim.paw + pmus - Pel) / R;
        sim.volAbs = Math.max(0, sim.volAbs + sim.flow * DT);
      }
      if (sim.flow > 0.03) {
        if (sim.phase === 'EXP') startInspiration(true);
        sim.volDeliveredInsp += sim.flow * DT; sim.breathTi = sim.phaseTime;
      } else {
        if (sim.phase === 'INSP_FLOW') { sim.phase = 'EXP'; sim.prevBreathEndT = sim.t; }
        sim.volExpired += Math.max(0, -sim.flow * DT); sim.apneaSeconds += DT;
      }
      sim.breathPeepTot = v.peep + Math.max(0, sim.volAbs / C);
      sim.palv = v.peep + sim.volAbs / C - pmus;
      finalizeStep(C);
      return;
    }

    // --- VCV, PCV, PRVC, PSV ---
    const mandPeriod = 60.0 / Math.max(1, v.rr);
    if (sim.phase === 'INSP_FLOW') {
      if (v.mode === 'VCV') {
        const vtL = v.volume / 1000.0, vPeak = v.flow / 60.0;
        let tFlow, flowCmd;
        if (v.pattern === 'CONSTANT') { tFlow = vtL / vPeak; flowCmd = vPeak; }
        else if (v.pattern === 'RAMP50') { tFlow = vtL / (0.75 * vPeak); flowCmd = vPeak * (1 - 0.5 * Math.min(1, sim.phaseTime / tFlow)); }
        else { tFlow = (2 * vtL) / vPeak; flowCmd = vPeak * Math.max(0.02, 1 - Math.min(1, sim.phaseTime / tFlow)); }

        const leakFlow = flowCmd * leakFrac;
        const lungFlow = flowCmd - leakFlow;
        sim.flow = flowCmd;
        sim.volAbs += lungFlow * DT;
        sim.volDeliveredInsp += lungFlow * DT;
        sim.volLeakInsp += leakFlow * DT;
        sim.peakInspFlow = Math.max(sim.peakInspFlow, flowCmd);
        const pelNew = v.peep + sim.volAbs / C;
        sim.paw = Math.max(0, R * lungFlow + pelNew - pmus);
        sim.palv = pelNew - pmus;
        if (pmus > 6 && sim.paw < v.peep + 1.5 && sim.phaseTime > 0.08) sim.flowStarveDetected = true;

        if ((sim.volDeliveredInsp + sim.volLeakInsp) >= vtL || sim.phaseTime >= tFlow) {
          enterPauseOrExp(v.ipause);
        }
      } else {
        // PCV, PRVC, PSV
        const deltaP = v.mode === 'PCV' ? v.dp : (v.mode === 'PRVC' ? v.prvcDp : v.ps);
        const ramp = Math.min(1.0, sim.phaseTime / Math.max(0.01, v.rise));
        let pawCmd = v.peep + deltaP * ramp;
        if (v.mode === 'PSV' && sim.phaseTime > p.dur + 0.15 && p.dur > 0.1) {
          sim.lateCycleDetected = true;
          pawCmd += Math.min(2.2, (sim.phaseTime - p.dur) * 2.5);
        }
        sim.paw = pawCmd;
        const lungFlow = (sim.paw + pmus - Pel) / R;
        const leakFlow = Math.max(0, (sim.paw - v.peep) * 0.04 * leakFrac);
        sim.flow = lungFlow + leakFlow;
        sim.volAbs = Math.max(0, sim.volAbs + lungFlow * DT);
        sim.volDeliveredInsp += Math.max(0, lungFlow * DT);
        sim.volLeakInsp += leakFlow * DT;
        sim.peakInspFlow = Math.max(sim.peakInspFlow, sim.flow);
        sim.palv = v.peep + sim.volAbs / C - pmus;

        let shouldCycle = false;
        if (v.mode === 'PCV' || v.mode === 'PRVC') { if (sim.phaseTime >= v.ti) shouldCycle = true; }
        else {
          const thresh = (v.cycle / 100.0) * sim.peakInspFlow;
          if ((sim.phaseTime > 0.12 && sim.flow <= thresh) || sim.phaseTime > 3.5) shouldCycle = true;
        }
        if (shouldCycle) {
          if (v.mode === 'PCV' && pmus > 4.0) sim.earlyCycleDetected = true;
          enterPauseOrExp(v.ipause);
        }
      }
    } else if (sim.phase === 'INSP_PAUSE') {
      sim.flow = 0;
      const pelNow = v.peep + sim.volAbs / C;
      sim.paw = Math.max(0, pelNow - pmus);
      sim.palv = sim.paw; sim.breathPlatP = sim.paw;
      const targetPause = Math.max(v.ipause, state.maneuver.inspHoldTimer > 0 ? 1.5 : 0);
      if (state.maneuver.inspHoldTimer > 0) state.maneuver.inspHoldTimer = Math.max(0, state.maneuver.inspHoldTimer - DT);
      if (sim.phaseTime >= targetPause && state.maneuver.inspHoldTimer <= 0) {
        sim.breathTi = sim.breathTime; sim.prevBreathEndT = sim.t; sim.phase = 'EXP'; sim.phaseTime = 0;
      }
    } else if (sim.phase === 'EXP_HOLD') {
      sim.flow = 0;
      const pelNow = v.peep + sim.volAbs / C;
      sim.paw = Math.max(0, pelNow - pmus);
      sim.palv = sim.paw; sim.breathPeepTot = pelNow;
      state.maneuver.expHoldTimer = Math.max(0, state.maneuver.expHoldTimer - DT);
      if (state.maneuver.expHoldTimer <= 0) startInspiration(false);
    } else {
      // EXPIRATION
      const flowPot = (v.peep + pmus - Pel) / R;
      sim.flow = flowPot;
      sim.volAbs = Math.max(0, sim.volAbs + flowPot * DT);
      if (flowPot < 0) sim.volExpired += (-flowPot) * DT * (1 - leakFrac * 0.35);

      const pDrop = (pmus > 0 && flowPot > 0) ? Math.min(pmus * 0.45, Math.abs(v.trigPress) + 0.8) : (pmus > 0 ? pmus * 0.18 : 0);
      sim.paw = Math.max(0, v.peep - pDrop);
      sim.palv = v.peep + sim.volAbs / C - pmus;
      sim.breathPeepTot = v.peep + sim.volAbs / C;

      let triggered = false;
      if (sim.phaseTime > 0.18 && pmus > 0.2) {
        if (v.trigType === 'FLOW') { if (flowPot * 60 >= v.trigFlow) triggered = true; }
        else { if (pmus >= (sim.volAbs / C) + Math.abs(v.trigPress)) triggered = true; }
      }
      if (triggered) { sim.neuralEffortTriggered = true; startInspiration(true); }
      else if (v.mode === 'VCV' || v.mode === 'PCV' || v.mode === 'PRVC') {
        if (sim.breathTime >= mandPeriod) {
          if (state.maneuver.expHoldRequest) {
            state.maneuver.expHoldRequest = false; state.maneuver.expHoldTimer = 2.0; sim.phase = 'EXP_HOLD'; sim.phaseTime = 0;
          } else startInspiration(false);
        }
      } else {
        sim.apneaSeconds += DT;
        if (state.maneuver.expHoldRequest && sim.phaseTime > 0.8) {
          state.maneuver.expHoldRequest = false; state.maneuver.expHoldTimer = 2.0; sim.phase = 'EXP_HOLD'; sim.phaseTime = 0;
        }
      }
    }

    finalizeStep(C);
  }

  function enterPauseOrExp(ipause) {
    const pauseDur = Math.max(ipause, state.maneuver.inspHoldRequest ? 1.5 : 0);
    if (pauseDur > 0.01) {
      sim.phase = 'INSP_PAUSE'; sim.phaseTime = 0;
      state.maneuver.inspHoldTimer = state.maneuver.inspHoldRequest ? 1.5 : 0;
      state.maneuver.inspHoldRequest = false;
    } else {
      sim.breathTi = sim.breathTime; sim.prevBreathEndT = sim.t; sim.phase = 'EXP'; sim.phaseTime = 0;
    }
  }

  function finalizeStep(C) {
    // Secretions sawtooth perturbation on measured flow
    let flowMeasured = sim.flow;
    if (state.patient.secr && Math.abs(sim.flow) > 0.08) {
      flowMeasured += 0.09 * Math.sin(2 * Math.PI * 12 * sim.t) * Math.sign(sim.flow);
    }

    // Esophageal & Transpulmonary Pressure (RTMaven equation)
    const volRelL = Math.max(0, sim.volAbs - sim.volBreathStart);
    sim.pes = state.patient.pes0 + (volRelL * 1000) / Math.max(40, state.patient.ccw) - sim.pmus;
    sim.pl = sim.paw - sim.pes;

    sim.breathPeakP = Math.max(sim.breathPeakP, sim.paw);
    sim.breathPmeanSum += sim.paw; sim.breathPmeanCount++;
    if (sim.pmus > 0) { sim.breathWobSum += sim.pmus * Math.max(0, sim.flow) * DT; sim.breathPtpSum += sim.pmus * DT; }

    // Capnography
    const etTarget = sim.metrics.etco2;
    const vdaL = state.patient.vda * Math.max(0.25, sim.metrics.vti / 1000.0);
    if (sim.phase === 'INSP_FLOW' || sim.phase === 'INSP_PAUSE') sim.capno *= 0.78;
    else if (sim.volExpired < vdaL * 1.1) sim.capno *= 0.85;
    else {
      const expFrac = Math.min(1, (sim.volExpired - vdaL) / Math.max(0.15, (sim.metrics.vti / 1000.0) - vdaL));
      const slope = Math.min(0.32, (state.patient.raw - 6) * 0.011);
      const p2 = 1.0 - Math.exp(-expFrac * (state.patient.raw > 18 ? 4.5 : 10.5));
      sim.capno += 0.35 * (etTarget * (1 - slope + slope * expFrac) * p2 - sim.capno);
    }

    const volRelMl = Math.max(0, volRelL * 1000);
    const flowLMin = flowMeasured * 60.0;
    if (!quietSim) {
      sim.history.push({ t: sim.t, paw: sim.paw, palv: sim.palv, pes: sim.pes, pmus: sim.pmus, flow: flowLMin, vol: volRelMl, capno: sim.capno });
      if (sim.history.length > MAX_SAMPLES) sim.history.shift();
      if (Math.round(sim.t * 200) % 2 === 0) sim.currentLoop.push({ paw: sim.paw, vol: volRelMl, flow: flowLMin });
    }
  }

  let quietSim = false;
  function prewarmSimulation(seconds = 14) {
    sim.history = []; sim.breathLog = []; sim.currentLoop = []; sim.lastLoop = [];
    sim.t = 0; sim.volAbs = 0; sim.volBreathStart = 0; sim.phase = 'EXP'; sim.phaseTime = 1.0; sim.breathTime = 5.0;
    sim.neuralTimer = 0; sim.ineffectiveCount = 0; sim.doubleTrigCount = 0;
    const steps = Math.round(seconds / DT);
    for (let i = 0; i < steps; i++) {
      stepPhysics();
      if (i % 100 === 0) updateGasAndHemodynamics(0.35);
    }
    updateGasAndHemodynamics(1.0);
  }

  function projectSteadyMetrics(seconds = 9) {
    const saved = {
      t: sim.t, phase: sim.phase, phaseTime: sim.phaseTime, breathTime: sim.breathTime,
      volAbs: sim.volAbs, volBreathStart: sim.volBreathStart, volDeliveredInsp: sim.volDeliveredInsp,
      volExpired: sim.volExpired, volLeakInsp: sim.volLeakInsp, flow: sim.flow, paw: sim.paw,
      palv: sim.palv, pes: sim.pes, pl: sim.pl, pmus: sim.pmus, capno: sim.capno,
      peakInspFlow: sim.peakInspFlow, peakExpFlow: sim.peakExpFlow, breathPeakP: sim.breathPeakP,
      breathPlatP: sim.breathPlatP, breathPeepTot: sim.breathPeepTot, breathPmeanSum: sim.breathPmeanSum,
      breathPmeanCount: sim.breathPmeanCount, breathWobSum: sim.breathWobSum, breathPtpSum: sim.breathPtpSum,
      breathTi: sim.breathTi, breathTe: sim.breathTe, breathTtot: sim.breathTtot,
      ineffectiveCount: sim.ineffectiveCount, doubleTrigCount: sim.doubleTrigCount,
      lateCycleDetected: sim.lateCycleDetected, flowStarveDetected: sim.flowStarveDetected,
      earlyCycleDetected: sim.earlyCycleDetected, neuralTimer: sim.neuralTimer,
      neuralEffortTriggered: sim.neuralEffortTriggered, neuralActive: sim.neuralActive,
      neuralPhaseT: sim.neuralPhaseT, prevBreathEndT: sim.prevBreathEndT, apneaSeconds: sim.apneaSeconds,
      breathLog: sim.breathLog.slice(),
      pharma: { ...state.pharma }, maneuver: { ...state.maneuver }
    };
    quietSim = true;
    sim.breathLog = []; sim.t = 0; sim.volAbs = 0; sim.volBreathStart = 0;
    sim.phase = 'EXP'; sim.phaseTime = 1.0; sim.breathTime = 5.0; sim.neuralTimer = 0;
    const steps = Math.round(seconds / DT);
    for (let i = 0; i < steps; i++) {
      stepPhysics();
      if (i % 150 === 0) updateGasAndHemodynamics(0.5);
    }
    updateGasAndHemodynamics(1.0);
    quietSim = false;
    const newM = { ...sim.metrics };
    Object.assign(sim, {
      t: saved.t, phase: saved.phase, phaseTime: saved.phaseTime, breathTime: saved.breathTime,
      volAbs: saved.volAbs, volBreathStart: saved.volBreathStart, volDeliveredInsp: saved.volDeliveredInsp,
      volExpired: saved.volExpired, volLeakInsp: saved.volLeakInsp, flow: saved.flow, paw: saved.paw,
      palv: saved.palv, pes: saved.pes, pl: saved.pl, pmus: saved.pmus, capno: saved.capno,
      peakInspFlow: saved.peakInspFlow, peakExpFlow: saved.peakExpFlow, breathPeakP: saved.breathPeakP,
      breathPlatP: saved.breathPlatP, breathPeepTot: saved.breathPeepTot, breathPmeanSum: saved.breathPmeanSum,
      breathPmeanCount: saved.breathPmeanCount, breathWobSum: saved.breathWobSum, breathPtpSum: saved.breathPtpSum,
      breathTi: saved.breathTi, breathTe: saved.breathTe, breathTtot: saved.breathTtot,
      ineffectiveCount: saved.ineffectiveCount, doubleTrigCount: saved.doubleTrigCount,
      lateCycleDetected: saved.lateCycleDetected, flowStarveDetected: saved.flowStarveDetected,
      earlyCycleDetected: saved.earlyCycleDetected, neuralTimer: saved.neuralTimer,
      neuralEffortTriggered: saved.neuralEffortTriggered, neuralActive: saved.neuralActive,
      neuralPhaseT: saved.neuralPhaseT, prevBreathEndT: saved.prevBreathEndT, apneaSeconds: saved.apneaSeconds,
      breathLog: saved.breathLog
    });
    state.pharma = saved.pharma;
    state.maneuver = saved.maneuver;
    sim.metrics = newM;
    return newM;
  }

  // --- THEME-AWARE CANVAS RENDERERS ---
  function getTC() {
    const cs = getComputedStyle(document.documentElement);
    const g = (v, fb) => (cs.getPropertyValue(v) || '').trim() || fb;
    return { bg: g('--canvas-bg', g('--content', '#faf4e6')), border: g('--card-border', '#d6c5a5'), fg: g('--foreground', '#2b2419'), muted: g('--muted-foreground', '#6c5e47'), primary: g('--primary', '#2c7a5b'), success: g('--success', '#2c7a5b'), warning: g('--warning', '#c78b28'), error: g('--error', '#cf5637'), c1: g('--chart-1', '#2c7a5b'), c2: g('--chart-2', '#3b8ea5'), c3: g('--chart-3', '#c78b28'), c4: g('--chart-4', '#cf5637'), c5: g('--chart-5', '#6c4668'), c6: g('--chart-6', '#2a7f78') };
  }
  function prepCanvas(canvas, lh) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(260, Math.floor(canvas.getBoundingClientRect().width));
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(lh * dpr)) {
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(lh * dpr); canvas.style.height = lh + 'px';
    }
    const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h: lh };
  }

  let hoverX = null;
  function drawWaveforms() {
    const canvas = document.getElementById('canvas-waveforms');
    const showCapno = state.overlays.capno;
    const { ctx, w, h } = prepCanvas(canvas, showCapno ? 460 : 370);
    const tc = getTC();
    ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);

    const panels = [
      { key: 'paw', title: 'Presión (cmH₂O)', min: 0, max: Math.max(40, Math.ceil((sim.metrics.ppeak + 8) / 10) * 10), color: tc.c1 },
      { key: 'flow', title: 'Flujo (L/min)', min: -90, max: 90, color: tc.c2, zero: true },
      { key: 'vol', title: 'Volumen (mL)', min: 0, max: Math.max(800, Math.ceil((sim.metrics.vti + 200) / 200) * 200), color: tc.c3 }
    ];
    if (showCapno) panels.push({ key: 'capno', title: 'Capnografía EtCO₂ (mmHg)', min: 0, max: Math.max(60, Math.ceil((sim.metrics.etco2 + 15) / 10) * 10), color: tc.c6 });

    const padL = 48, padR = 12, padT = 8, padB = 20, gap = 10;
    const panelH = (h - padT - padB - gap * (panels.length - 1)) / panels.length;
    const plotW = w - padL - padR;
    const tEnd = sim.t, tStart = tEnd - state.timeScale, hist = sim.history;
    let startIdx = 0; while (startIdx < hist.length && hist[startIdx].t < tStart) startIdx++;

    panels.forEach((pan, pi) => {
      const y0 = padT + pi * (panelH + gap), y1 = y0 + panelH;
      const mapY = (val) => y1 - ((Math.max(pan.min, Math.min(pan.max, val)) - pan.min) / (pan.max - pan.min)) * panelH;
      const mapX = (t) => padL + ((t - tStart) / state.timeScale) * plotW;

      ctx.strokeStyle = tc.border; ctx.lineWidth = 1; ctx.strokeRect(padL, y0, plotW, panelH);
      const ticks = pan.zero ? [pan.min, 0, pan.max] : [pan.min, (pan.min + pan.max) / 2, pan.max];
      ctx.font = '12px ui-monospace, monospace'; ctx.fillStyle = tc.muted; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ticks.forEach(tk => {
        const yy = mapY(tk);
        ctx.strokeStyle = tk === 0 && pan.zero ? tc.muted : tc.border;
        ctx.globalAlpha = tk === 0 && pan.zero ? 0.55 : 0.35;
        ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(padL + plotW, yy); ctx.stroke();
        ctx.globalAlpha = 1; ctx.fillText(Math.round(tk).toString(), padL - 6, yy);
      });

      if (pan.key === 'vol' && state.overlays.zone !== 'none') {
        const zL = (state.overlays.zone === 'ards' ? 4 : 6) * sim.metrics.ibw;
        const zH = (state.overlays.zone === 'ards' ? 6 : 8) * sim.metrics.ibw;
        ctx.fillStyle = tc.success; ctx.globalAlpha = 0.14;
        ctx.fillRect(padL, mapY(zH), plotW, Math.max(2, mapY(zL) - mapY(zH)));
        ctx.globalAlpha = 0.85; ctx.font = '12px sans-serif'; ctx.textAlign = 'right';
        ctx.fillText(`${state.overlays.zone === 'ards' ? 'SDRA' : 'Estándar'} ${Math.round(zL)}–${Math.round(zH)} mL`, padL + plotW - 6, mapY(zH) + 10);
        ctx.globalAlpha = 1;
      }

      ctx.font = 'bold 12px sans-serif'; ctx.fillStyle = tc.fg; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText(pan.title, padL + 6, y0 + 4);
      if (startIdx >= hist.length) return;

      if (pan.key === 'paw') {
        if (state.overlays.pmus) {
          ctx.beginPath(); ctx.strokeStyle = tc.c5; ctx.lineWidth = 1.6;
          for (let i = startIdx; i < hist.length; i += 2) { const x = mapX(hist[i].t), y = mapY(hist[i].pmus); i === startIdx ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }
        if (state.overlays.pes) {
          ctx.beginPath(); ctx.strokeStyle = tc.primary; ctx.setLineDash([2, 3]); ctx.lineWidth = 1.6;
          for (let i = startIdx; i < hist.length; i += 2) { const x = mapX(hist[i].t), y = mapY(hist[i].pes); i === startIdx ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke(); ctx.setLineDash([]);
        }
        if (state.overlays.palv) {
          ctx.beginPath(); ctx.strokeStyle = tc.c4; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.7;
          for (let i = startIdx; i < hist.length; i += 2) { const x = mapX(hist[i].t), y = mapY(hist[i].palv); i === startIdx ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke(); ctx.setLineDash([]);
        }
      }

      ctx.beginPath(); ctx.strokeStyle = pan.color; ctx.lineWidth = 2.2;
      for (let i = startIdx; i < hist.length; i += 2) { const x = mapX(hist[i].t), y = mapY(hist[i][pan.key]); i === startIdx ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke();

      if (pan.key === 'capno' && hist.length - startIdx > 2) {
        ctx.lineTo(mapX(hist[hist.length - 1].t), mapY(0)); ctx.lineTo(mapX(hist[startIdx].t), mapY(0)); ctx.closePath();
        ctx.fillStyle = tc.c6; ctx.globalAlpha = 0.14; ctx.fill(); ctx.globalAlpha = 1;
      }
    });

    ctx.font = '12px ui-monospace, monospace'; ctx.fillStyle = tc.muted; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    const step = state.timeScale <= 7 ? 1 : (state.timeScale <= 15 ? 3 : 5);
    for (let s = 0; s <= state.timeScale; s += step) ctx.fillText(`-${state.timeScale - s}s`, padL + (s / state.timeScale) * plotW, h - 16);

    if (hoverX !== null && hoverX >= padL && hoverX <= padL + plotW && hist.length > 0) {
      const targetT = tStart + ((hoverX - padL) / plotW) * state.timeScale;
      let nearest = hist[startIdx] || hist[0], best = Infinity;
      for (let i = startIdx; i < hist.length; i++) { const d = Math.abs(hist[i].t - targetT); if (d < best) { best = d; nearest = hist[i]; } }
      ctx.strokeStyle = tc.fg; ctx.globalAlpha = 0.5; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(hoverX, padT); ctx.lineTo(hoverX, h - padB); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      document.getElementById('cursor-readout').textContent = `Paw ${nearest.paw.toFixed(1)} · Palv ${nearest.palv.toFixed(1)} · Pes ${nearest.pes.toFixed(1)} · Flujo ${nearest.flow.toFixed(0)} · Vol ${Math.round(nearest.vol)}`;
    }
  }

  function drawLoops() {
    const tc = getTC(), loop = sim.lastLoop.length > 15 ? sim.lastLoop : sim.currentLoop;
    const pad = { l: 48, r: 16, t: 16, b: 36 };
    const pMax = Math.max(40, Math.ceil((sim.metrics.ppeak + 6) / 10) * 10);
    const vMax = Math.max(700, Math.ceil((sim.metrics.vti + 150) / 100) * 100);

    const { ctx: c1, w: w1, h: h1 } = prepCanvas(document.getElementById('canvas-pv'), 320);
    c1.fillStyle = tc.bg; c1.fillRect(0, 0, w1, h1);
    const pw = w1 - pad.l - pad.r, ph = h1 - pad.t - pad.b;
    const mx1 = p => pad.l + (Math.max(0, Math.min(pMax, p)) / pMax) * pw;
    const my1 = v => pad.t + ph - (Math.max(0, Math.min(vMax, v)) / vMax) * ph;
    c1.strokeStyle = tc.border; c1.strokeRect(pad.l, pad.t, pw, ph);
    c1.font = '12px ui-monospace, monospace'; c1.fillStyle = tc.muted;
    for (let i = 0; i <= 4; i++) {
      c1.textAlign = 'center'; c1.fillText(Math.round((pMax / 4) * i), mx1((pMax / 4) * i), pad.t + ph + 16);
      c1.textAlign = 'right'; c1.fillText(Math.round((vMax / 4) * i), pad.l - 6, my1((vMax / 4) * i) + 4);
    }
    c1.textAlign = 'center'; c1.fillText('Presión Paw (cmH₂O)', pad.l + pw / 2, h1 - 6);
    c1.strokeStyle = tc.c4; c1.setLineDash([5, 4]); c1.beginPath(); c1.moveTo(mx1(sim.metrics.peeptot), my1(0)); c1.lineTo(mx1(sim.metrics.pplat), my1(sim.metrics.vte)); c1.stroke(); c1.setLineDash([]);
    if (loop.length > 2) {
      c1.beginPath(); c1.strokeStyle = tc.c1; c1.lineWidth = 2.4;
      loop.forEach((pt, i) => i === 0 ? c1.moveTo(mx1(pt.paw), my1(pt.vol)) : c1.lineTo(mx1(pt.paw), my1(pt.vol)));
      c1.stroke();
    }

    const { ctx: c2, w: w2, h: h2 } = prepCanvas(document.getElementById('canvas-fv'), 320);
    c2.fillStyle = tc.bg; c2.fillRect(0, 0, w2, h2);
    const pw2 = w2 - pad.l - pad.r, ph2 = h2 - pad.t - pad.b, fMax = 90;
    const mx2 = v => pad.l + (Math.max(0, Math.min(vMax, v)) / vMax) * pw2;
    const my2 = f => pad.t + ph2 / 2 - (Math.max(-fMax, Math.min(fMax, f)) / fMax) * (ph2 / 2);
    c2.strokeStyle = tc.border; c2.strokeRect(pad.l, pad.t, pw2, ph2);
    c2.strokeStyle = tc.muted; c2.globalAlpha = 0.5; c2.beginPath(); c2.moveTo(pad.l, my2(0)); c2.lineTo(pad.l + pw2, my2(0)); c2.stroke(); c2.globalAlpha = 1;
    c2.font = '12px ui-monospace, monospace'; c2.fillStyle = tc.muted;
    [-80, -40, 0, 40, 80].forEach(fv => { c2.textAlign = 'right'; c2.fillText(fv, pad.l - 6, my2(fv) + 4); });
    for (let i = 0; i <= 4; i++) { c2.textAlign = 'center'; c2.fillText(Math.round((vMax / 4) * i), mx2((vMax / 4) * i), pad.t + ph2 + 16); }
    c2.fillText('Volumen (mL)', pad.l + pw2 / 2, h2 - 6);
    if (loop.length > 2) {
      let minF = 0; c2.beginPath(); c2.strokeStyle = tc.c2; c2.lineWidth = 2.4;
      loop.forEach((pt, i) => { if (pt.flow < minF) minF = pt.flow; i === 0 ? c2.moveTo(mx2(pt.vol), my2(pt.flow)) : c2.lineTo(mx2(pt.vol), my2(pt.flow)); });
      c2.stroke();
      document.getElementById('loop-pef-label').textContent = `PEF ${Math.abs(minF).toFixed(0)} L/min`;
    }
    document.getElementById('loop-cstat-label').textContent = `Cst = ${sim.metrics.ceff.toFixed(0)} mL/cmH₂O`;
  }

  function drawDavenport() {
    const { ctx, w, h } = prepCanvas(document.getElementById('canvas-davenport'), 270);
    const tc = getTC(); ctx.fillStyle = tc.bg; ctx.fillRect(0, 0, w, h);
    const pad = { l: 42, r: 14, t: 16, b: 32 }, pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
    const mx = p => pad.l + ((Math.max(7.0, Math.min(7.7, p)) - 7.0) / 0.7) * pw;
    const my = hc => pad.t + ph - ((Math.max(6, Math.min(44, hc)) - 6) / 38) * ph;

    // 4 softly tinted clinical quadrants split at pH=7.40 and HCO3=24!
    const xMid = mx(7.40), yMid = my(24);
    ctx.fillStyle = tc.error; ctx.globalAlpha = 0.06; ctx.fillRect(pad.l, pad.t, xMid - pad.l, yMid - pad.t); // Top-left: Acidosis Resp
    ctx.fillStyle = tc.warning; ctx.globalAlpha = 0.07; ctx.fillRect(pad.l, yMid, xMid - pad.l, pad.t + ph - yMid); // Bottom-left: Acidosis Metab
    ctx.fillStyle = tc.c2; ctx.globalAlpha = 0.06; ctx.fillRect(xMid, pad.t, pad.l + pw - xMid, yMid - pad.t); // Top-right: Alcalosis Metab
    ctx.fillStyle = tc.c5; ctx.globalAlpha = 0.06; ctx.fillRect(xMid, yMid, pad.l + pw - xMid, pad.t + ph - yMid); // Bottom-right: Alcalosis Resp
    ctx.globalAlpha = 1;

    // Crosshairs at pH 7.40 & HCO3 24
    ctx.strokeStyle = tc.border; ctx.setLineDash([3, 3]); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(xMid, pad.t); ctx.lineTo(xMid, pad.t + ph); ctx.moveTo(pad.l, yMid); ctx.lineTo(pad.l + pw, yMid); ctx.stroke();
    ctx.setLineDash([]);

    // Green NORMAL center box (pH 7.35–7.45, HCO3 22–26)
    const nx = mx(7.35), ny = my(26), nw = mx(7.45) - nx, nh = my(22) - ny;
    ctx.fillStyle = tc.success; ctx.globalAlpha = 0.24; ctx.fillRect(nx, ny, nw, nh); ctx.globalAlpha = 1;
    ctx.strokeStyle = tc.success; ctx.lineWidth = 1.6; ctx.strokeRect(nx, ny, nw, nh);

    // Quadrant labels in plain Spanish so anyone reads it in 1 second!
    ctx.font = '700 10px sans-serif'; ctx.textBaseline = 'top';
    ctx.fillStyle = tc.error; ctx.textAlign = 'left'; ctx.fillText('ACIDOSIS', pad.l + 6, pad.t + 5); ctx.fillText('RESPIRATORIA (↑CO₂)', pad.l + 6, pad.t + 17);
    ctx.fillStyle = tc.c2; ctx.textAlign = 'right'; ctx.fillText('ALCALOSIS', pad.l + pw - 6, pad.t + 5); ctx.fillText('METABÓLICA (↑HCO₃)', pad.l + pw - 6, pad.t + 17);
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = tc.warning; ctx.textAlign = 'left'; ctx.fillText('ACIDOSIS', pad.l + 6, pad.t + ph - 16); ctx.fillText('METABÓLICA (↓HCO₃)', pad.l + 6, pad.t + ph - 4);
    ctx.fillStyle = tc.c5; ctx.textAlign = 'right'; ctx.fillText('ALCALOSIS', pad.l + pw - 6, pad.t + ph - 16); ctx.fillText('RESPIRATORIA (↓CO₂)', pad.l + pw - 6, pad.t + ph - 4);

    // Single crisp PaCO2 = 40 reference curve (no spaghetti!)
    ctx.beginPath(); ctx.strokeStyle = tc.primary; ctx.globalAlpha = 0.72; ctx.lineWidth = 1.6;
    let st = false;
    for (let p = 7.0; p <= 7.7; p += 0.01) {
      const hc = 0.0301 * 40 * Math.pow(10, p - 6.1);
      if (hc >= 6 && hc <= 44) { const x = mx(p), y = my(hc); st ? ctx.lineTo(x, y) : (ctx.moveTo(x, y), st = true); }
    }
    ctx.stroke(); ctx.globalAlpha = 1;

    ctx.strokeStyle = tc.border; ctx.lineWidth = 1; ctx.strokeRect(pad.l, pad.t, pw, ph);
    ctx.font = '10.5px ui-monospace, monospace'; ctx.fillStyle = tc.muted; ctx.textBaseline = 'top';
    [7.0, 7.2, 7.4, 7.6].forEach(p => { ctx.textAlign = 'center'; ctx.fillText(p.toFixed(1), mx(p), pad.t + ph + 4); });
    ctx.textBaseline = 'middle';
    [10, 24, 38].forEach(hc => { ctx.textAlign = 'right'; ctx.fillText(hc, pad.l - 5, my(hc)); });
    ctx.font = '600 10px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.fillText('← Ácido   |   pH arterial   |   Alcalino →', pad.l + pw / 2, h - 2);

    // Live patient glowing point + readable callout pill!
    const m = sim.metrics;
    const px = mx(m.ph), py = my(m.hco3);
    const isNorm = m.ph >= 7.35 && m.ph <= 7.45 && m.hco3 >= 22 && m.hco3 <= 26;
    const dotCol = isNorm ? tc.success : ((m.ph < 7.25 || m.ph > 7.55) ? tc.error : tc.warning);
    ctx.beginPath(); ctx.arc(px, py, 11, 0, Math.PI * 2); ctx.fillStyle = dotCol; ctx.globalAlpha = 0.25; ctx.fill(); ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fillStyle = dotCol; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = tc.fg; ctx.stroke();

    const lbl = `pH ${m.ph.toFixed(2)} · CO₂ ${Math.round(m.paco2)}`;
    ctx.font = '700 10px ui-monospace, monospace';
    const lw = ctx.measureText(lbl).width + 10;
    const lx = Math.max(pad.l + 4, Math.min(pad.l + pw - lw - 4, px - lw / 2));
    const ly = py > pad.t + 36 ? py - 24 : py + 12;
    ctx.fillStyle = tc.card; ctx.fillRect(lx, ly, lw, 16);
    ctx.strokeStyle = dotCol; ctx.lineWidth = 1.2; ctx.strokeRect(lx, ly, lw, 16);
    ctx.fillStyle = tc.fg; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(lbl, lx + 5, ly + 8);
  }

  function updateLungAndFormulas() {
    const m = sim.metrics, v = state.vent, p = state.patient;
    const vNow = Math.max(0, (sim.volAbs - sim.volBreathStart) * 1000);
    const sc = 0.86 + Math.min(0.32, (vNow / Math.max(300, m.ibw * 10)) * 0.30);
    document.getElementById('lung-lobes').setAttribute('transform', `translate(130, 130) scale(${sc.toFixed(3)})`);
    document.getElementById('svg-diaphragm').setAttribute('d', `M36 218 Q130 ${(198 + Math.min(26, sim.pmus * 1.4)).toFixed(1)} 224 218`);
    document.getElementById('svg-lung-vol').textContent = `V(t) = ${Math.round(vNow)} mL · Pmus = ${sim.pmus.toFixed(1)}`;

    let cVar = 'var(--success)', badge = 'Zona Protectora';
    if (m.pplat > 30 || m.dp > 15 || m.vtKg > 8.5) { cVar = 'var(--error)'; badge = 'Riesgo VILI'; }
    else if (m.pplat > 26 || m.dp > 13 || m.autopeep > 2.5) { cVar = 'var(--warning)'; badge = 'Precaución'; }
    ['lung-left', 'lung-right'].forEach(id => { const el = document.getElementById(id); el.setAttribute('fill', cVar); el.setAttribute('stroke', cVar); });
    const b = document.getElementById('lung-safety-badge'); b.textContent = badge; b.style.color = cVar;

    document.getElementById('lung-vtkg').textContent = `${m.vtKg.toFixed(1)} mL/kg`;
    document.getElementById('lung-pl').textContent = `${m.plPlat.toFixed(1)} / ${m.pesEe.toFixed(1)}`;
    document.getElementById('lung-ceff').textContent = `${m.ceff.toFixed(0)} mL/cmH₂O`;
    document.getElementById('lung-shunt').textContent = `${m.shuntEff.toFixed(1)}%`;

    document.getElementById('live-formulas').innerHTML = `
      <div><strong>1. Movimiento y Transpulmonar (RTMaven/ICU360):</strong><br/>
      P<sub>pico</sub> (${m.ppeak.toFixed(1)}) = P<sub>res</sub> (${Math.max(0, m.ppeak - m.pplat).toFixed(1)}) + P<sub>plat</sub> (${m.pplat.toFixed(1)})<br/>
      P<sub>L,plat</sub> = P<sub>plat</sub> − P<sub>es,ei</sub> = <strong>${m.plPlat.toFixed(1)} cmH₂O</strong> (C<sub>cw</sub> ${p.ccw}, P<sub>es,ee</sub> ${p.pes0})</div>
      <div class="pt-1 border-t border-[var(--card-border)]"><strong>2. Constante τ y Auto-PEEP:</strong><br/>
      τ = ${p.raw} × ${(m.ceff / 1000).toFixed(3)} = <strong>${m.tau.toFixed(2)} s</strong> (3τ = ${(3 * m.tau).toFixed(2)} s) · Auto-PEEP = <strong>${m.autopeep.toFixed(1)}</strong></div>
      <div class="pt-1 border-t border-[var(--card-border)]"><strong>3. Poder Mecánico (SMV Vento / Gattinoni):</strong><br/>
      MP Total = <strong>${m.mp.toFixed(1)} J/min</strong> (Estát ${m.mpStatic.toFixed(1)} · Tidal ${m.mpTidal.toFixed(1)} · Res ${m.mpRes.toFixed(1)} · PL ${m.mpPl.toFixed(1)})</div>
      <div class="pt-1 border-t border-[var(--card-border)]"><strong>4. Cardiopulmonar (CANVENT) y Gases (xLung):</strong><br/>
      CO = <strong>${m.co.toFixed(2)} L/min</strong> → MAP = <strong>${Math.round(m.map)} mmHg</strong> (P<sub>med</sub> ${m.pmean.toFixed(1)})<br/>
      V̇<sub>A</sub> = ${m.va.toFixed(2)} → PaCO₂ <strong>${m.paco2.toFixed(1)}</strong> · pH <strong>${m.ph.toFixed(2)}</strong> · PaO₂ <strong>${m.pao2.toFixed(0)}</strong> (P/F <strong>${Math.round(m.pf)}</strong>)</div>`;
  }

  function updateUI() {
    const m = sim.metrics, v = state.vent, al = state.alarms;
    const setC = (id, txt, lvl) => { const el = document.getElementById(id); if (!el) return; el.textContent = txt; el.style.color = lvl === 'err' ? 'var(--error)' : (lvl === 'warn' ? 'var(--warning)' : 'var(--foreground)'); };

    setC('m-spo2', `${m.spo2}`, m.spo2 < al.spo2Min ? 'err' : (m.spo2 < 93 ? 'warn' : 'ok'));
    document.getElementById('m-pf-sub').textContent = `P/F ${Math.round(m.pf)}`;
    setC('m-map', `${Math.round(m.map)}`, m.map < al.mapMin ? 'err' : (m.map < 70 ? 'warn' : 'ok'));
    document.getElementById('m-co').textContent = `${m.co.toFixed(1)} L/m`;
    document.getElementById('m-hr-sub').textContent = `FC ${Math.round(m.hr)} · EtCO₂ ${Math.round(m.etco2)}`;

    setC('m-ppeak', m.ppeak.toFixed(1), m.ppeak > al.pMax ? 'err' : (m.ppeak > 35 ? 'warn' : 'ok'));
    document.getElementById('m-pmean-sub').textContent = `Pmed ${m.pmean.toFixed(1)}`;
    setC('m-pplat', m.pplat.toFixed(1), m.pplat > 30 ? 'err' : (m.pplat > 26 ? 'warn' : 'ok'));
    document.getElementById('m-dp-sub').textContent = `ΔP ${m.dp.toFixed(1)} · PL ${m.plPlat.toFixed(1)}`;
    setC('m-peeptot', m.peeptot.toFixed(1), m.autopeep > 3 ? 'warn' : 'ok');
    document.getElementById('m-autopeep-sub').textContent = `Auto ${m.autopeep.toFixed(1)}`;
    setC('m-vte', `${Math.round(m.vte)}`, (m.vte < al.volMin || m.vte > al.volMax) ? 'err' : 'ok');
    document.getElementById('m-vtkg-sub').textContent = `${m.vtKg.toFixed(1)} mL/kg`;
    document.getElementById('m-ve').textContent = m.ve.toFixed(1);
    document.getElementById('m-rr').textContent = `${Math.round(m.rr)} rpm`;
    document.getElementById('m-ie-sub').textContent = `I:E ${m.ieStr} · τ ${m.tau.toFixed(2)}s`;
    setC('m-ph', m.ph.toFixed(2), (m.ph < 7.25 || m.ph > 7.55) ? 'err' : ((m.ph < 7.35 || m.ph > 7.45) ? 'warn' : 'ok'));
    document.getElementById('m-abg-sub').textContent = `CO₂ ${Math.round(m.paco2)} · O₂ ${Math.round(m.pao2)}`;

    document.getElementById('val-volume-kg').textContent = `(${(v.volume / m.ibw).toFixed(1)} mL/kg)`;
    document.getElementById('val-prvc-now').textContent = `(ΔP auto: ${v.prvcDp.toFixed(1)})`;
    document.getElementById('val-aprv-pef').textContent = `${sim.aprvEndFlowPct}% (meta 50–75%)`;
    document.getElementById('p-ibw-bmi').textContent = `${m.ibw.toFixed(1)} · ${m.bmi.toFixed(1)}`;

    // INTUITIVE ABG PANEL: Visual Range Gauges + Status Pills + 3-Step Bedside Guide!
    const setGauge = (key, val, fmtStr, min, max, loOk, hiOk, loCrit, hiCrit) => {
      const pct = Math.max(2, Math.min(98, ((val - min) / (max - min)) * 100));
      let lvl = 'ok', stTxt = 'NORMAL ✓';
      if (val < loCrit) { lvl = 'err'; stTxt = 'MUY BAJO ↓'; }
      else if (val > hiCrit) { lvl = 'err'; stTxt = 'MUY ALTO ↑'; }
      else if (val < loOk) { lvl = 'warn'; stTxt = 'BAJO ↓'; }
      else if (val > hiOk) { lvl = 'warn'; stTxt = 'ALTO ↑'; }
      const col = lvl === 'err' ? 'var(--error)' : (lvl === 'warn' ? 'var(--warning)' : 'var(--success)');
      const valEl = document.getElementById(`abg-${key}`); if (valEl) { valEl.textContent = fmtStr; valEl.style.color = lvl === 'ok' ? 'var(--foreground)' : col; }
      const stEl = document.getElementById(`abg-st-${key}`); if (stEl) { stEl.textContent = stTxt; stEl.style.color = col; }
      const dotEl = document.getElementById(`abg-dot-${key}`); if (dotEl) { dotEl.style.left = `${pct.toFixed(1)}%`; dotEl.style.background = col; dotEl.style.color = col; }
      const cardEl = document.getElementById(`abg-card-${key}`); if (cardEl) cardEl.style.borderColor = lvl === 'ok' ? 'var(--card-border)' : col;
    };

    setGauge('ph', m.ph, m.ph.toFixed(2), 7.0, 7.7, 7.35, 7.45, 7.25, 7.55);
    setGauge('paco2', m.paco2, m.paco2.toFixed(1), 15, 95, 35, 45, 25, 58);
    setGauge('hco3', m.hco3, m.hco3.toFixed(1), 8, 40, 22, 26, 16, 32);
    setGauge('pao2', m.pao2, m.pao2.toFixed(1), 30, 250, 75, 130, 60, 200);
    setGauge('sao2', m.sao2, `${m.sao2.toFixed(1)}%`, 65, 100, 92, 100, 88, 101);
    setGauge('pf', m.pf, `${Math.round(m.pf)}`, 0, 500, 300, 999, 150, 999);

    setC('abg-be', (m.be >= 0 ? '+' : '') + m.be.toFixed(1), Math.abs(m.be) > 6 ? 'err' : (Math.abs(m.be) > 2.5 ? 'warn' : 'ok'));
    setC('abg-paet', m.paEt.toFixed(1), m.paEt > 12 ? 'err' : (m.paEt > 6 ? 'warn' : 'ok'));
    document.getElementById('abg-pao2-alv').textContent = m.pAO2.toFixed(1);
    setC('abg-aa', m.aaGrad.toFixed(1), m.aaGrad > 100 ? 'err' : (m.aaGrad > 25 ? 'warn' : 'ok'));

    // xLung-style Always-Visible Color-Alert Gasometry Pills
    const gasColorMode = document.getElementById('sel-gas-color')?.value || 'color';
    const setGasPill = (id, txt, lvl) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = txt;
      el.className = 'gas-pill ' + (gasColorMode === 'plain' ? 'gas-plain' : (lvl === 'err' ? 'gas-err' : (lvl === 'warn' ? 'gas-warn' : 'gas-ok')));
    };
    setGasPill('gl-ph', m.ph.toFixed(2), (m.ph < 7.25 || m.ph > 7.55) ? 'err' : ((m.ph < 7.35 || m.ph > 7.45) ? 'warn' : 'ok'));
    setGasPill('gl-paco2', `${Math.round(m.paco2)}`, (m.paco2 < 25 || m.paco2 > 55) ? 'err' : ((m.paco2 < 35 || m.paco2 > 45) ? 'warn' : 'ok'));
    setGasPill('gl-hco3', `${Math.round(m.hco3)}`, (m.hco3 < 18 || m.hco3 > 30) ? 'err' : ((m.hco3 < 22 || m.hco3 > 26) ? 'warn' : 'ok'));
    setGasPill('gl-be', `${Math.round(m.be) > 0 ? '+' : ''}${Math.round(m.be)}`, Math.abs(m.be) > 6 ? 'err' : (Math.abs(m.be) > 2 ? 'warn' : 'ok'));
    setGasPill('gl-pao2-alv', `${Math.round(m.pAO2)}`, m.pAO2 < 60 ? 'err' : (m.pAO2 < 90 ? 'warn' : 'ok'));
    setGasPill('gl-pao2', `${Math.round(m.pao2)}`, m.pao2 < 60 ? 'err' : ((m.pao2 < 75 || m.pao2 > 130) ? 'warn' : 'ok'));
    setGasPill('gl-aa', `${Math.round(m.aaGrad)}`, m.aaGrad > 60 ? 'err' : (m.aaGrad > 20 ? 'warn' : 'ok'));
    setGasPill('gl-sao2', `${Math.round(m.sao2)}`, m.sao2 < 88 ? 'err' : (m.sao2 < 92 ? 'warn' : 'ok'));

    let diag = '✓ Equilibrio Normal', diagLvl = 'ok', actionHint = 'Gasometría en rango objetivo. Mueve PEEP, FR, VT o FiO₂ a la izquierda para observar los cambios en vivo.';
    if (m.ph < 7.35) {
      diagLvl = m.ph < 7.25 ? 'err' : 'warn';
      if (m.paco2 > 45 && m.be < -3) { diag = '⛔ Acidosis Mixta'; actionHint = `pH ácido (${m.ph.toFixed(2)}) por retención de CO₂ (${m.paco2.toFixed(0)}) + componente metabólico (BE ${m.be.toFixed(1)}). Sube ventilación minuto si no hay Auto-PEEP.`; }
      else if (m.paco2 > 45) { diag = '⚠ Acidosis Respiratoria'; actionHint = `pH ácido (${m.ph.toFixed(2)}) porque retiene CO₂ (${m.paco2.toFixed(0)} mmHg). ${m.autopeep > 3 ? 'Hay Auto-PEEP: baja FR para dar más tiempo espiratorio.' : 'Sube FR o VT para lavar CO₂.'}`; }
      else { diag = '⚠ Acidosis Metabólica'; actionHint = `pH ácido (${m.ph.toFixed(2)}) por bicarbonato bajo (${m.hco3.toFixed(1)} mEq/L, BE ${m.be.toFixed(1)}). Revisa causa metabólica y compensación ventilatoria.`; }
    } else if (m.ph > 7.45) {
      diagLvl = m.ph > 7.55 ? 'err' : 'warn';
      if (m.paco2 < 35 && m.be > 3) { diag = '⚠ Alcalosis Mixta'; actionHint = `pH alcalino (${m.ph.toFixed(2)}) con CO₂ bajo (${m.paco2.toFixed(0)}) y HCO₃⁻ alto (${m.hco3.toFixed(1)}). Baja la FR o el VT.`; }
      else if (m.paco2 < 35) { diag = '⚠ Alcalosis Respiratoria'; actionHint = `Hiperventilación: PaCO₂ baja (${m.paco2.toFixed(0)} mmHg) sube el pH a ${m.ph.toFixed(2)}. Baja FR o VT.`; }
      else { diag = '⚠ Alcalosis Metabólica'; actionHint = `pH alcalino (${m.ph.toFixed(2)}) por HCO₃⁻ elevado (${m.hco3.toFixed(1)} mEq/L).`; }
    }
    if (m.pf < 200) actionHint += ` Además hay hipoxemia (P/F ${Math.round(m.pf)}): titula PEEP o FiO₂.`;

    const dCol = diagLvl === 'err' ? 'var(--error)' : (diagLvl === 'warn' ? 'var(--warning)' : 'var(--success)');
    const dBadge = document.getElementById('abg-diagnosis-badge');
    dBadge.textContent = diag; dBadge.style.color = dCol; dBadge.style.borderColor = dCol;
    document.getElementById('abg-hero-card').style.borderColor = diagLvl === 'ok' && m.pf >= 200 ? 'var(--border)' : dCol;
    document.getElementById('abg-action-hint').textContent = actionHint;

    const pfTxt = m.pf < 100 ? `⛔ SDRA Severo (P/F ${Math.round(m.pf)})` : (m.pf < 200 ? `⚠ SDRA Moderado (P/F ${Math.round(m.pf)})` : (m.pf <= 300 ? `⚠ SDRA Leve (P/F ${Math.round(m.pf)})` : `✓ Oxigenación Normal (P/F ${Math.round(m.pf)})`));
    const bNote = document.getElementById('abg-berlin-note');
    bNote.textContent = pfTxt;
    bNote.style.color = m.pf < 150 ? 'var(--error)' : (m.pf <= 300 ? 'var(--warning)' : 'var(--success)');

    document.getElementById('abg-step-1').innerHTML = `<strong>1. pH (${m.ph.toFixed(2)}):</strong> ${m.ph < 7.35 ? 'Acidemia (bajo <7.35).' : (m.ph > 7.45 ? 'Alcalemia (alto >7.45).' : 'En rango normal (7.35–7.45) ✓.')}`;
    document.getElementById('abg-step-2').innerHTML = `<strong>2. Causa:</strong> PaCO₂ ${m.paco2.toFixed(1)} mmHg (${m.paco2 > 45 ? 'retiene CO₂' : (m.paco2 < 35 ? 'hiperventila' : 'normal')}) · HCO₃⁻ ${m.hco3.toFixed(1)} mEq/L (${m.hco3 < 22 ? 'bajo' : (m.hco3 > 26 ? 'alto' : 'normal')}).`;
    document.getElementById('abg-step-3').innerHTML = `<strong>3. Oxigenación:</strong> PaO₂ ${m.pao2.toFixed(0)} mmHg · SaO₂ ${m.sao2.toFixed(0)}% · Gradiente A-a ${m.aaGrad.toFixed(0)} mmHg.`;

    // Panel 3 Power & Weaning
    document.getElementById('adv-mp').textContent = `${m.mp.toFixed(1)} J/m`;
    document.getElementById('adv-mp-el').textContent = `${m.mpStatic.toFixed(1)} / ${m.mpTidal.toFixed(1)}`;
    document.getElementById('adv-mp-res').textContent = `${m.mpRes.toFixed(1)} / ${m.mpPl.toFixed(1)}`;
    document.getElementById('adv-tau').textContent = `${m.tau.toFixed(2)}s · ${Math.max(0, m.ppeak - m.pplat).toFixed(1)}`;
    document.getElementById('adv-pes').textContent = `${m.pesEe.toFixed(1)} / ${m.plPlat.toFixed(1)}`;
    document.getElementById('adv-leak').textContent = `${Math.round(m.vti)} · ${Math.round(m.leakPct)}%`;
    document.getElementById('adv-p01').textContent = `${m.p01.toFixed(1)} · ${Math.round(m.rsbi)}`;
    document.getElementById('adv-wob').textContent = `${m.wob.toFixed(2)} · ${Math.round(m.ptp)}`;
    document.getElementById('adv-fluids').textContent = `${state.fluids.boluses} (${state.fluids.boluses * 500} mL)`;

    // Badges
    const holdEl = document.getElementById('hold-indicator');
    if (sim.phase === 'INSP_PAUSE' && state.maneuver.inspHoldTimer > 0) { holdEl.classList.remove('hidden'); holdEl.textContent = `HOLD INSP → Pplat = ${sim.paw.toFixed(1)} cmH₂O`; }
    else if (sim.phase === 'EXP_HOLD') { holdEl.classList.remove('hidden'); holdEl.textContent = `HOLD ESP → PEEPtot = ${sim.paw.toFixed(1)} (Auto ${Math.max(0, sim.paw - v.peep).toFixed(1)})`; }
    else holdEl.classList.add('hidden');

    const phEl = document.getElementById('pharma-indicator');
    if (state.pharma.active) { phEl.classList.remove('hidden'); phEl.textContent = `Cisatracurio ${state.pharma.dose} mg · Bloqueo ${Math.round(state.pharma.blockade * 100)}%`; }
    else phEl.classList.add('hidden');

    // Alarms
    const acts = [];
    if (m.vte < al.volMin) acts.push(`Vol Bajo (${Math.round(m.vte)})`);
    if (m.vte > al.volMax) acts.push(`Vol Alto (${Math.round(m.vte)})`);
    if (m.ppeak > al.pMax) acts.push(`Pva Alta (${m.ppeak.toFixed(1)})`);
    if (m.rr < al.fMin || m.rr > al.fMax) acts.push(`FR (${Math.round(m.rr)})`);
    if (sim.apneaSeconds > al.apnea) acts.push(`APNEA (${sim.apneaSeconds.toFixed(0)}s)`);
    if (m.spo2 < al.spo2Min) acts.push(`SpO₂ Baja (${m.spo2}%)`);
    if (m.map < al.mapMin) acts.push(`HIPOTENSIÓN MAP ${Math.round(m.map)} mmHg`);
    if (m.etco2 < al.etMin || m.etco2 > al.etMax) acts.push(`EtCO₂ (${Math.round(m.etco2)})`);
    const ab = document.getElementById('alarm-bar');
    if (acts.length) {
      ab.classList.remove('hidden');
      ab.innerHTML = `<span class="font-bold" style="color:var(--error)">⚠ ALARMAS:</span>` + acts.map(a => `<span class="px-2 py-0.5 rounded bg-[var(--content)] border font-medium" style="border-color:var(--error);color:var(--error)">${a}</span>`).join('');
    } else ab.classList.add('hidden');

    // Clinical Tutor
    const tips = [];
    if (state.activeAsync !== 'none' && ASYNC_SCENARIOS[state.activeAsync]) tips.push({ sev: 'info', text: `<strong>${ASYNC_SCENARIOS[state.activeAsync].title}:</strong> ${ASYNC_SCENARIOS[state.activeAsync].note}` });
    if (m.map < al.mapMin) tips.push({ sev: 'err', text: `<strong>Compromiso hemodinámico (MAP ${Math.round(m.map)} mmHg, CO ${m.co.toFixed(2)} L/min):</strong> La presión intratorácica elevada (Pmed ${m.pmean.toFixed(1)} + Auto-PEEP ${m.autopeep.toFixed(1)}) reduce el retorno venoso. Reduzca PEEP/FR o presione <strong>💧 Bolo 500 mL</strong>.` });
    if (m.autopeep > 1.5 && v.mode !== 'APRV') tips.push({ sev: 'warn', text: `<strong>Auto-PEEP (${m.autopeep.toFixed(1)} cmH₂O):</strong> τ = ${m.tau.toFixed(2)} s requiere ~${(3 * m.tau).toFixed(1)} s, pero Te = ${m.te.toFixed(2)} s. Reduzca FR o suba flujo.` });
    if (m.dp > 15 || m.pplat > 30) tips.push({ sev: 'err', text: `<strong>Riesgo VILI:</strong> Pplat = ${m.pplat.toFixed(1)}, ΔP = ${m.dp.toFixed(1)} cmH₂O (PL,plat = ${m.plPlat.toFixed(1)}). Reduzca VT (4–6 mL/kg) o ΔP.` });
    if (m.leakPct > 12) tips.push({ sev: 'warn', text: `<strong>Fuga de circuito (${Math.round(m.leakPct)}%):</strong> VTi (${Math.round(m.vti)}) &gt; VTe (${Math.round(m.vte)} mL). Observe el bucle P–V abierto.` });
    if (state.patient.secr) tips.push({ sev: 'warn', text: `<strong>Secreciones activas:</strong> Observe el patrón en <em>diente de sierra</em> en la curva de flujo y bucle F–V.` });
    if (sim.flowStarveDetected) tips.push({ sev: 'warn', text: `<strong>Hambre de flujo:</strong> Pmus (${state.patient.pmus}) supera el flujo fijo en VCV. Aumente flujo o pase a PCV/PRVC.` });
    if (sim.ineffectiveCount >= 1) tips.push({ sev: 'warn', text: `<strong>Esfuerzos inefectivos detectados:</strong> Reduzca Auto-PEEP y ajuste PEEP externa/sensibilidad.` });
    if (sim.doubleTrigCount >= 1) tips.push({ sev: 'err', text: `<strong>Doble disparo (Breath Stacking):</strong> Prolongue Ti o ajuste sedación.` });
    if (sim.lateCycleDetected) tips.push({ sev: 'warn', text: `<strong>Ciclado tardío en PSV:</strong> Suba Cycling-off a 40–55%.` });
    if (sim.earlyCycleDetected) tips.push({ sev: 'warn', text: `<strong>Ciclado precoz en PCV:</strong> Prolongue Ti.` });
    if (m.spo2 < 90) tips.push({ sev: 'err', text: `<strong>Hipoxemia (SpO₂ ${m.spo2}%, P/F ${Math.round(m.pf)}):</strong> Suba FiO₂, titule PEEP o pruebe <strong>Decúbito Prono</strong>.` });
    if (tips.length === 0) tips.push({ sev: 'ok', text: `<strong>Metas protectoras alcanzadas:</strong> Pplat ${m.pplat.toFixed(1)}, ΔP ${m.dp.toFixed(1)}, MP ${m.mp.toFixed(1)} J/min, MAP ${Math.round(m.map)} mmHg, pH ${m.ph.toFixed(2)}, SpO₂ ${m.spo2}%. Pruebe <strong>PRVC</strong>, <strong>APRV</strong>, perfil <strong>Obesidad (Pes)</strong> o activar <strong>Fuga/Secreciones</strong>.` });

    const sp = document.getElementById('tutor-status-pill');
    const err = tips.some(t => t.sev === 'err'), warn = tips.some(t => t.sev === 'warn');
    sp.textContent = err ? 'Alerta Clínica' : (warn ? 'Requiere Ajuste' : 'Metas Protectoras');
    sp.style.color = err ? 'var(--error)' : (warn ? 'var(--warning)' : 'var(--success)');
    document.getElementById('tutor-messages').innerHTML = tips.map(t => {
      const col = t.sev === 'err' ? 'var(--error)' : (t.sev === 'warn' ? 'var(--warning)' : (t.sev === 'info' ? 'var(--primary)' : 'var(--success)'));
      return `<div class="pl-2.5 py-1 border-l-2 bg-[var(--content)] rounded-r-md pr-2" style="border-color:${col}">${t.text}</div>`;
    }).join('');
  }

  function syncControlsFromState() {
    const v = state.vent, p = state.patient;
    document.querySelectorAll('.mode-btn').forEach(b => b.dataset.active = (b.dataset.mode === v.mode) ? 'true' : 'false');
    document.getElementById('mode-summary-banner').innerHTML = MODE_DESCRIPTIONS[v.mode];
    document.querySelectorAll('.ctrl-row').forEach(r => r.classList.toggle('hidden', !(r.dataset.modes || '').split(' ').includes(v.mode)));
    const sv = (id, vid, val, fmt = x => x) => { const e = document.getElementById(id); if (e) { if (e.type === 'checkbox') e.checked = !!val; else e.value = val; } if (vid) { const ve = document.getElementById(vid); if (ve) ve.textContent = fmt(val); } };
    sv('in-volume', 'val-volume', v.volume); sv('in-rr', 'val-rr', v.rr); sv('in-flow', 'val-flow', v.flow); sv('in-pattern', null, v.pattern);
    sv('in-dp', 'val-dp', v.dp); sv('in-pmax', 'val-pmax', v.pmax); sv('in-ti', 'val-ti', v.ti, x => Number(x).toFixed(1));
    sv('in-rise', 'val-rise', v.rise, x => Number(x).toFixed(2)); sv('in-ps', 'val-ps', v.ps); sv('in-cycle', 'val-cycle', v.cycle);
    sv('in-phigh', 'val-phigh', v.phigh); sv('in-plow', 'val-plow', v.plow); sv('in-thigh', 'val-thigh', v.thigh, x => Number(x).toFixed(1)); sv('in-tlow', 'val-tlow', v.tlow, x => Number(x).toFixed(2));
    sv('in-peep', 'val-peep', v.peep); sv('in-fio2', 'val-fio2', v.fio2); sv('in-ipause', 'val-ipause', v.ipause, x => Number(x).toFixed(1));
    sv('in-trig-type', null, v.trigType); sv('in-trig-flow', 'val-trig-flow', v.trigFlow); sv('in-trig-press', 'val-trig-press', v.trigPress, x => Number(x).toFixed(1));
    document.getElementById('trig-flow-wrap').classList.toggle('hidden', v.trigType !== 'FLOW');
    document.getElementById('trig-press-wrap').classList.toggle('hidden', v.trigType !== 'PRESSURE');

    sv('p-sex', null, p.sex); sv('p-age', null, p.age); sv('p-height', null, p.height); sv('p-weight', null, p.weight); sv('p-temp', null, p.temp);
    sv('p-raw', 'val-p-raw', p.raw); sv('p-cst', 'val-p-cst', p.cst); sv('p-ccw', 'val-p-ccw', p.ccw); sv('p-pes0', 'val-p-pes0', p.pes0);
    sv('p-vd', 'val-p-vd', p.vd, x => Number(x).toFixed(2)); sv('p-vda', 'val-p-vda', p.vda, x => Number(x).toFixed(2));
    sv('p-shunt', 'val-p-shunt', p.shunt); sv('p-pmus', 'val-p-pmus', p.pmus); sv('p-nrr', 'val-p-nrr', p.nrr); sv('p-dur', 'val-p-dur', p.dur, x => Number(x).toFixed(1));
    sv('p-leak', 'val-p-leak', p.leak); sv('p-secretions', null, p.secr);
    sv('p-peep-resp', null, p.peepResp); sv('p-position', null, p.pos); sv('p-altitude', null, p.alt); sv('p-metabolic', null, p.metabolic);
  }

  const cardFlashTimers = {};
  function flashCard(cardId, deltaId, diff, fmtDiff, severity) {
    const card = document.getElementById(cardId);
    const chip = document.getElementById(deltaId);
    if (!card || !chip) return;
    card.classList.remove('card-flash-up', 'card-flash-ok', 'card-flash-warn', 'card-flash-err');
    if (Math.abs(diff) < 1e-6) { chip.classList.add('hidden'); return; }
    const cls = severity === 'err' ? 'card-flash-err' : (severity === 'warn' ? 'card-flash-warn' : (severity === 'ok' ? 'card-flash-ok' : 'card-flash-up'));
    const col = severity === 'err' ? 'var(--error)' : (severity === 'warn' ? 'var(--warning)' : (severity === 'ok' ? 'var(--success)' : 'var(--primary)'));
    void card.offsetWidth;
    card.classList.add(cls);
    chip.textContent = `${diff > 0 ? '+' : ''}${fmtDiff} ${diff > 0 ? '↑' : '↓'}`;
    chip.style.color = col;
    chip.style.border = `1px solid ${col}`;
    chip.style.background = 'var(--content)';
    chip.classList.remove('hidden');
    clearTimeout(cardFlashTimers[cardId]);
    cardFlashTimers[cardId] = setTimeout(() => {
      card.classList.remove('card-flash-up', 'card-flash-ok', 'card-flash-warn', 'card-flash-err');
      chip.classList.add('hidden');
    }, 3400);
  }

  function flashMonitorCards(prevM, newM) {
    if (!prevM || !newM) return;
    const dSpo2 = Math.round(newM.spo2) - Math.round(prevM.spo2);
    if (Math.abs(dSpo2) >= 1) flashCard('card-m-spo2', 'delta-m-spo2', dSpo2, `${dSpo2}%`, dSpo2 > 0 ? 'ok' : (newM.spo2 < 90 ? 'err' : 'warn'));

    const dMap = Math.round(newM.map) - Math.round(prevM.map);
    if (Math.abs(dMap) >= 1) flashCard('card-m-map', 'delta-m-map', dMap, `${dMap}`, newM.map < state.alarms.mapMin ? 'err' : (dMap > 0 ? 'ok' : 'warn'));

    const dPpeak = newM.ppeak - prevM.ppeak;
    if (Math.abs(dPpeak) >= 0.4) flashCard('card-m-ppeak', 'delta-m-ppeak', dPpeak, dPpeak.toFixed(1), newM.ppeak > state.alarms.pMax ? 'err' : (dPpeak > 0 ? 'warn' : 'ok'));

    const dPplat = newM.pplat - prevM.pplat;
    if (Math.abs(dPplat) >= 0.4) flashCard('card-m-pplat', 'delta-m-pplat', dPplat, dPplat.toFixed(1), (newM.pplat > 30 || newM.dp > 15) ? 'err' : (dPplat > 0 ? 'warn' : 'ok'));

    const dPeep = newM.peeptot - prevM.peeptot;
    if (Math.abs(dPeep) >= 0.3) flashCard('card-m-peep', 'delta-m-peep', dPeep, dPeep.toFixed(1), newM.autopeep > 3 ? 'err' : 'up');

    const dVte = Math.round(newM.vte) - Math.round(prevM.vte);
    if (Math.abs(dVte) >= 8) flashCard('card-m-vte', 'delta-m-vte', dVte, `${dVte}`, (newM.vtKg > 8.5 || newM.vte < state.alarms.volMin) ? 'err' : 'up');

    const dVe = newM.ve - prevM.ve;
    if (Math.abs(dVe) >= 0.25) flashCard('card-m-ve', 'delta-m-ve', dVe, dVe.toFixed(1), 'up');

    const dPh = newM.ph - prevM.ph;
    if (Math.abs(dPh) >= 0.015) flashCard('card-m-ph', 'delta-m-ph', dPh, dPh.toFixed(2), (newM.ph < 7.25 || newM.ph > 7.55) ? 'err' : ((newM.ph >= 7.35 && newM.ph <= 7.45) ? 'ok' : 'warn'));
  }

  function getClinicalWhy(key, oldVal, newVal, newM) {
    const up = Number(newVal) > Number(oldVal);
    switch (key) {
      case 'peep':
        return up
          ? (newM.pplat > 30 || newM.map < 68
              ? 'PEEP alto puede reclutar alvéolos, pero vigila sobredistensión (Pmeseta/ΔP), caída del retorno venoso (MAP) y espacio muerto.'
              : 'Subir PEEP mantiene más alvéolos abiertos al final de la espiración (sube Pmed y tiende a bajar Shunt si el pulmón es reclutable).')
          : 'Bajar PEEP alivia la presión intratorácica (mejora MAP/retorno venoso y baja Ppico/Pmeseta), pero arriesga colapso alveolar y caída de SpO₂.';
      case 'volume':
        return up
          ? 'Más Volumen Corriente (VT) aumenta VE y lava CO₂, pero eleva Pmeseta, ΔP y riesgo de volutrauma (meta protectora 4–8 mL/kg IBW).'
          : 'Menos VT protege el pulmón (baja Pmeseta, ΔP y Poder Mecánico), pero reduce VE y hace subir PaCO₂ (hipercapnia permisiva).';
      case 'rr':
        return up
          ? (newM.autopeep > 1.5
              ? '⚠ Al subir mucho la FR acortaste el tiempo espiratorio (Te < 3τ): aparece Auto-PEEP, atrapamiento aéreo y riesgo de retener CO₂ o caer MAP.'
              : 'Subir FR aumenta el Volumen Minuto (VE) y lava más CO₂ (baja PaCO₂ y sube pH), elevando el Poder Mecánico.')
          : 'Bajar FR prolonga el tiempo espiratorio (ayuda a vaciar Auto-PEEP), pero reduce el lavado de CO₂ (sube PaCO₂).';
      case 'flow':
        return up
          ? 'Más flujo acorta Ti y da más tiempo para espirar (ayuda en EPOC/asma), pero eleva la presión resistiva y Ppico (sin cambiar Pmeseta).'
          : 'Menor flujo suaviza Ppico y alarga Ti, pero reduce el tiempo espiratorio y puede generar hambre de flujo si el paciente tiene esfuerzo.';
      case 'dp':
        return up
          ? 'En PCV subir ΔP empuja más volumen corriente (VTe y VE suben → baja PaCO₂), pero aumenta Pmeseta y energía entregada al pulmón.'
          : 'Bajar ΔP en PCV reduce VTe y presiones alveolares, pero puede bajar VE y retener CO₂.';
      case 'ti':
        return up
          ? 'Prolongar Ti eleva Pmed (mejora oxigenación) y en PCV/PRVC da más tiempo para llenar el pulmón, pero acorta Te (ojo con Auto-PEEP).'
          : 'Acortar Ti da más tiempo espiratorio para vaciar aire atrapado, aunque en PCV puede entregar menos volumen.';
      case 'ps':
        return up
          ? 'Más Presión de Soporte asiste más cada esfuerzo espontáneo (sube VTe, baja WOB y lava CO₂); demasiado soporte puede causar ciclado tardío.'
          : 'Menos PS exige mayor trabajo respiratorio al paciente (prueba de destete); vigila RSBI y caída de VTe.';
      case 'cycle':
        return up
          ? 'Subir Cycling-off corta antes la inspiración en PSV (ideal en EPOC para evitar ciclado tardío y dar más tiempo espiratorio).'
          : 'Bajar Cycling-off alarga el soporte inspiratorio en PSV (da más VTe, pero en obstructivos puede causar ciclado tardío).';
      case 'fio2':
        return up
          ? 'Subir FiO₂ eleva directamente PAO₂ y PaO₂/SpO₂ sin cambiar presiones ni reclutar alvéolos; evitar FiO₂ > 60% prolongado si no es necesario.'
          : 'Bajar FiO₂ reduce riesgo de hiperoxia y atelectasia por absorción; vigila que SpO₂ se mantenga en 92–98%.';
      case 'phigh':
        return up
          ? 'Subir P-high en APRV eleva la presión media (recluta y oxigena más), pero vigila Pmeseta/PL y retorno venoso (MAP).'
          : 'Bajar P-high disminuye estrés alveolar y presión intratorácica, aunque reduce el gradiente de liberación y puede bajar SpO₂.';
      case 'tlow':
        return up
          ? 'Alargar T-low en APRV deja salir más volumen (lava más CO₂), pero si el flujo final cae <50% del PEF los alvéolos colapsan (desreclutamiento).'
          : 'Acortar T-low corta el flujo más cerca de 75% del PEF (mantiene Auto-PEEP protectora TCAV™), pero libera menos volumen y sube PaCO₂.';
      case 'thigh':
        return up
          ? 'Alargar T-high aumenta el tiempo en presión alta (sube Pmed/oxigenación), pero reduce liberaciones por minuto (sube PaCO₂).'
          : 'Acortar T-high genera más liberaciones por minuto (lava CO₂), aunque reduce el tiempo total de reclutamiento.';
      case 'plow':
        return 'En protocolo TCAV™ clásico P-low se mantiene en 0 cmH₂O para maximizar el flujo espiratorio pico (PEF) y controlar la PEEP intrínseca solo con T-low.';
      case 'ipause':
        return 'La pausa inspiratoria a flujo cero permite visualizar directamente Pmeseta (Palv) en la curva de Paw, pero acorta el tiempo espiratorio.';
      case 'raw':
        return up
          ? 'Mayor resistencia (broncoespasmo/tubo estrecho) eleva Ppico − Pmeseta y la constante τ = R·C, dificultando el vaciado y generando Auto-PEEP.'
          : 'Menor resistencia reduce Ppico y facilita el vaciado espiratorio (cae Auto-PEEP).';
      case 'cst':
        return up
          ? 'Pulmón más distensible necesita menos presión para el mismo VT (bajan Pmeseta y ΔP), pero prolonga τ = R·C.'
          : 'Pulmón más rígido (SDRA/edema) dispara Pmeseta y ΔP en VCV, o reduce drásticamente VTe en PCV/PSV.';
      case 'shunt':
        return up
          ? 'Más Shunt (Qs/Qt) significa sangre que pasa sin oxigenarse: caen PaO₂, SpO₂ y P/F con pobre respuesta solo a FiO₂.'
          : 'Menor Shunt mejora inmediatamente PaO₂, SpO₂ y el índice PaO₂/FiO₂.';
      case 'pos':
        return newVal === 'PRONE'
          ? 'Decúbito Prono recluta zonas dorsales colapsadas, homogeniza la ventilación, baja el Shunt y mejora P/F y Cst.'
          : 'Volver a Supino puede redistribuir perfusión/ventilación hacia el colapso dorsal y bajar P/F en SDRA.';
      case 'fluid':
        return 'El bolo de 500 mL aumenta la precarga venosa, compensando la compresión intratorácica por PEEP/Auto-PEEP: suben Gasto Cardíaco (CO) y MAP.';
      case 'cisa':
        return 'Cisatracurio (BNM) suprime el esfuerzo muscular (Pmus → 0) en segundos: elimina asincronías y hambre de flujo, pero requiere modo controlado (VCV/PCV/PRVC).';
      case 'mode':
        return `Cambio a ${newVal}: revisa en la tarjeta superior cómo varían presiones (Ppico/Pmeseta), volumen (VTe/VE) y sincronía con este modo.`;
      case 'preset':
        return 'Nuevo perfil fisiopatológico cargado: observa la nueva mecánica (Cst/Raw), el Shunt y los ajustes recomendados en el Tutor Clínico.';
      default:
        return 'Observa las tarjetas iluminadas arriba en el Monitor de Cabecera y el movimiento en las curvas en vivo.';
    }
  }

  function renderLiveImpact(actionPill, whyHint, prevM, newM) {
    const pill = document.getElementById('feed-action-pill');
    const list = document.getElementById('feed-list');
    if (!pill || !list) return;
    pill.textContent = actionPill;

    const rows = [];
    const addRow = (label, before, after, unit, diff, tone) => {
      const arrow = diff > 0 ? '↑ SUBE' : '↓ BAJA';
      const col = tone === 'err' ? 'var(--error)' : (tone === 'warn' ? 'var(--warning)' : (tone === 'ok' ? 'var(--success)' : 'var(--primary)'));
      rows.push(`<div class="flex items-start gap-1.5"><span class="font-mono font-extrabold shrink-0" style="color:${col}">${rows.length + 1}.</span><div><strong>${label}</strong> <span class="font-mono font-bold" style="color:${col}">${arrow}</span> <span class="font-mono text-[0.78rem] text-[var(--muted-foreground)]">(${before} → ${after}${unit})</span></div></div>`);
    };

    if (prevM && newM) {
      const dSpo2 = Math.round(newM.spo2) - Math.round(prevM.spo2);
      const dPf = Math.round(newM.pf) - Math.round(prevM.pf);
      if (Math.abs(dSpo2) >= 1 || Math.abs(dPf) >= 12) {
        addRow(`SpO₂ / P/F`, `${Math.round(prevM.spo2)}% (${Math.round(prevM.pf)})`, `${Math.round(newM.spo2)}% (${Math.round(newM.pf)})`, '', dSpo2 !== 0 ? dSpo2 : dPf, (dSpo2 > 0 || dPf > 0) ? 'ok' : (newM.spo2 < 90 ? 'err' : 'warn'));
      }
      const dCo2 = newM.paco2 - prevM.paco2;
      if (Math.abs(dCo2) >= 0.8) {
        const good = Math.abs(newM.paco2 - 40) < Math.abs(prevM.paco2 - 40);
        addRow(`PaCO₂ (pH ${newM.ph.toFixed(2)})`, prevM.paco2.toFixed(1), newM.paco2.toFixed(1), ' mmHg', dCo2, good ? 'ok' : (newM.ph < 7.25 || newM.ph > 7.55 ? 'err' : 'warn'));
      }
      const dPplat = newM.pplat - prevM.pplat;
      const dPpeak = newM.ppeak - prevM.ppeak;
      if (Math.abs(dPplat) >= 0.4) {
        addRow(`Pmeseta (ΔP ${newM.dp.toFixed(1)})`, prevM.pplat.toFixed(1), newM.pplat.toFixed(1), ' cmH₂O', dPplat, (newM.pplat > 30 || newM.dp > 15) ? 'err' : (dPplat > 0 ? 'warn' : 'ok'));
      } else if (Math.abs(dPpeak) >= 0.5) {
        addRow(`Ppico`, prevM.ppeak.toFixed(1), newM.ppeak.toFixed(1), ' cmH₂O', dPpeak, newM.ppeak > state.alarms.pMax ? 'err' : (dPpeak > 0 ? 'warn' : 'ok'));
      }
      const dAuto = newM.autopeep - prevM.autopeep;
      const dPeep = newM.peeptot - prevM.peeptot;
      if (Math.abs(dAuto) >= 0.4) {
        addRow(`Auto-PEEP`, prevM.autopeep.toFixed(1), newM.autopeep.toFixed(1), ' cmH₂O', dAuto, dAuto > 0 ? (newM.autopeep > 3 ? 'err' : 'warn') : 'ok');
      } else if (Math.abs(dPeep) >= 0.5) {
        addRow(`PEEPtot`, prevM.peeptot.toFixed(1), newM.peeptot.toFixed(1), ' cmH₂O', dPeep, 'up');
      }
      const dVte = Math.round(newM.vte) - Math.round(prevM.vte);
      const dVe = newM.ve - prevM.ve;
      if (Math.abs(dVte) >= 12) {
        addRow(`VTe (${newM.vtKg.toFixed(1)} mL/kg)`, Math.round(prevM.vte), Math.round(newM.vte), ' mL', dVte, newM.vtKg > 8.5 ? 'err' : 'up');
      } else if (Math.abs(dVe) >= 0.3) {
        addRow(`Volumen Minuto (VE)`, prevM.ve.toFixed(1), newM.ve.toFixed(1), ' L/min', dVe, 'up');
      }
      const dMap = Math.round(newM.map) - Math.round(prevM.map);
      if (Math.abs(dMap) >= 2) {
        addRow(`MAP / CO (${newM.co.toFixed(1)} L/m)`, Math.round(prevM.map), Math.round(newM.map), ' mmHg', dMap, newM.map < state.alarms.mapMin ? 'err' : (dMap > 0 ? 'ok' : 'warn'));
      }
    }

    const outRows = rows.length ? rows.slice(0, 4) : [`<div class="text-[var(--muted-foreground)]">Cambio sutil en estado estable (observa la forma de las curvas en vivo).</div>`];
    outRows.push(`<div class="pt-1 mt-1 border-t border-[var(--card-border)] text-[0.78rem] text-[var(--muted-foreground)]"><strong class="text-[var(--foreground)]">Por qué / Qué vigilar:</strong> ${whyHint}</div>`);
    list.innerHTML = outRows.join('');
  }

  function applyLiveChange(key, actionPill, oldVal, newVal, prevM, usePrewarm = false) {
    const newM = usePrewarm ? (prewarmSimulation(10), { ...sim.metrics }) : projectSteadyMetrics(8.5);
    updateUI();
    renderCurrentView();
    flashMonitorCards(prevM, newM);
    renderLiveImpact(actionPill, getClinicalWhy(key, oldVal, newVal, newM), prevM, newM);
  }

  function bindEvents() {
    document.querySelectorAll('.mode-btn').forEach(btn => btn.addEventListener('click', () => {
      const oldMode = state.vent.mode, nextMode = btn.dataset.mode;
      if (oldMode === nextMode) return;
      const prevM = { ...sim.metrics };
      state.vent.mode = nextMode;
      if (state.vent.mode === 'PSV' && state.patient.pmus === 0) { state.patient.pmus = 6; state.patient.nrr = 15; state.patient.dur = 0.6; }
      else if (state.vent.mode === 'CPAP' && state.patient.pmus === 0) { state.patient.pmus = 12; state.patient.nrr = 14; state.patient.dur = 0.9; }
      else if (state.vent.mode === 'PRVC') { state.vent.prvcDp = Math.max(8, Math.min(25, (state.vent.volume / Math.max(15, state.patient.cst)))); }
      syncControlsFromState();
      applyLiveChange('mode', `Modo: ${oldMode} → ${nextMode}`, oldMode, nextMode, prevM, false);
    }));
    document.querySelectorAll('[data-view]').forEach(btn => btn.addEventListener('click', () => {
      state.view = btn.dataset.view;
      document.querySelectorAll('[data-view]').forEach(b => b.dataset.active = (b.dataset.view === state.view) ? 'true' : 'false');
      ['waveforms', 'loops', 'abg', 'lung'].forEach(v => document.getElementById(`view-${v}`).classList.toggle('hidden', v !== state.view));
      document.getElementById('waveform-toggles').classList.toggle('hidden', state.view !== 'waveforms');
      renderCurrentView();
    }));
    document.querySelectorAll('[data-panel]').forEach(btn => btn.addEventListener('click', () => {
      state.panel = btn.dataset.panel;
      document.querySelectorAll('[data-panel]').forEach(b => b.dataset.active = (b.dataset.panel === state.panel) ? 'true' : 'false');
      ['vent', 'patient', 'mech'].forEach(p => document.getElementById(`panel-${p}`).classList.toggle('hidden', p !== state.panel));
    }));
    document.querySelectorAll('[data-timescale]').forEach(btn => btn.addEventListener('click', () => {
      state.timeScale = Number(btn.dataset.timescale);
      document.querySelectorAll('[data-timescale]').forEach(b => b.dataset.active = (b === btn) ? 'true' : 'false');
      drawWaveforms();
    }));

    document.getElementById('chk-palv').addEventListener('change', e => { state.overlays.palv = e.target.checked; drawWaveforms(); });
    document.getElementById('chk-pes').addEventListener('change', e => { state.overlays.pes = e.target.checked; drawWaveforms(); });
    document.getElementById('chk-pmus').addEventListener('change', e => { state.overlays.pmus = e.target.checked; drawWaveforms(); });
    document.getElementById('chk-capno').addEventListener('change', e => { state.overlays.capno = e.target.checked; drawWaveforms(); });
    document.getElementById('sel-zone').addEventListener('change', e => { state.overlays.zone = e.target.value; drawWaveforms(); });

    document.getElementById('btn-pause').addEventListener('click', e => { state.running = !state.running; e.target.textContent = state.running ? '⏸ Pausar' : '▶ Reanudar'; });
    document.getElementById('btn-insp-hold').addEventListener('click', () => {
      state.maneuver.inspHoldRequest = true; if (state.vent.mode === 'CPAP') state.maneuver.inspHoldTimer = 1.5;
      renderLiveImpact('Hold Inspiratorio (1.5 s)', `Flujo detenido al final de la inspiración: mira la meseta en Paw para leer Pmeseta (${sim.metrics.pplat.toFixed(1)} cmH₂O) y ΔP (${sim.metrics.dp.toFixed(1)} cmH₂O).`, null, null);
    });
    document.getElementById('btn-exp-hold').addEventListener('click', () => {
      state.maneuver.expHoldRequest = true; if (state.vent.mode === 'CPAP') state.maneuver.expHoldTimer = 2.0;
      renderLiveImpact('Hold Espiratorio (2.0 s)', `Oclusión al final de la espiración: mira el ascenso de Paw para leer PEEPtot (${sim.metrics.peeptot.toFixed(1)}) y Auto-PEEP (${sim.metrics.autopeep.toFixed(1)} cmH₂O).`, null, null);
    });
    document.getElementById('btn-fluid').addEventListener('click', () => {
      const prevM = { ...sim.metrics };
      state.fluids.boluses++; state.fluids.preloadBoost = Math.min(2.0, state.fluids.preloadBoost + 0.55);
      updateGasAndHemodynamics(1.0);
      const newM = { ...sim.metrics };
      updateUI(); renderCurrentView();
      flashMonitorCards(prevM, newM);
      renderLiveImpact(`💧 Bolo 500 mL (#${state.fluids.boluses})`, getClinicalWhy('fluid', 0, 1, newM), prevM, newM);
    });
    document.getElementById('btn-reset').addEventListener('click', () => {
      const prevM = { ...sim.metrics };
      state.activeAsync = 'none'; document.getElementById('sel-async').value = 'none'; document.getElementById('sel-preset').value = 'normal_no_effort';
      state.patient = { ...CLINICAL_PRESETS.normal_no_effort };
      state.vent = { mode: 'VCV', volume: 500, rr: 14, flow: 30, pattern: 'CONSTANT', dp: 10, pmax: 35, prvcDp: 10, ti: 1.0, rise: 0.10, ps: 10, cycle: 25, phigh: 24, plow: 0, thigh: 4.5, tlow: 0.50, peep: 5, fio2: 21, ipause: 0.0, trigType: 'FLOW', trigFlow: 2, trigPress: -2.0 };
      state.pharma = { active: false, blockade: 0, timer: 0, duration: 0, dose: 0 };
      state.fluids = { boluses: 0, preloadBoost: 0 };
      syncControlsFromState();
      applyLiveChange('reset', '↺ Reset a Normal VCV', 0, 1, prevM, true);
    });

    document.getElementById('sel-preset').addEventListener('change', e => {
      const k = e.target.value; if (k === 'custom' || !CLINICAL_PRESETS[k]) return;
      const prevM = { ...sim.metrics };
      state.activeAsync = 'none'; document.getElementById('sel-async').value = 'none';
      state.patient = { ...CLINICAL_PRESETS[k] };
      if (k === 'severe_ards' || k === 'covid_ards') { state.vent.fio2 = 60; state.vent.peep = 10; }
      else if (k === 'moderate_ards') { state.vent.fio2 = 45; state.vent.peep = 8; }
      else if (k === 'obesity') { state.vent.peep = 12; state.overlays.pes = true; document.getElementById('chk-pes').checked = true; }
      else if (k === 'normal_no_effort') { state.vent.fio2 = 21; state.vent.peep = 5; }
      syncControlsFromState();
      const label = e.target.options?.[e.target.selectedIndex]?.text || k;
      applyLiveChange('preset', `Perfil: ${label.split('(')[0].trim()}`, 0, 1, prevM, true);
    });

    document.getElementById('sel-async').addEventListener('change', e => {
      const k = e.target.value; state.activeAsync = k; if (k === 'none' || !ASYNC_SCENARIOS[k]) return;
      const prevM = { ...sim.metrics };
      state.patient = { ...ASYNC_SCENARIOS[k].patient }; state.vent = { ...state.vent, ...ASYNC_SCENARIOS[k].vent };
      document.getElementById('sel-preset').value = 'custom';
      syncControlsFromState();
      applyLiveChange('preset', `Asincronía: ${ASYNC_SCENARIOS[k].title}`, 0, 1, prevM, true);
    });

    const VENT_LABELS = {
      volume: ['VT', ' mL'], rr: ['FR', ' rpm'], flow: ['Flujo', ' L/m'], pattern: ['Onda', ''],
      dp: ['ΔP', ' cmH₂O'], pmax: ['Pmax', ' cmH₂O'], ti: ['Ti', ' s'], rise: ['Rise', ' s'],
      ps: ['PS', ' cmH₂O'], cycle: ['Cycling', '%'], phigh: ['P-high', ' cmH₂O'], plow: ['P-low', ' cmH₂O'],
      thigh: ['T-high', ' s'], tlow: ['T-low', ' s'], peep: ['PEEP', ' cmH₂O'], fio2: ['FiO₂', '%'],
      ipause: ['Pausa', ' s'], trigType: ['Trigger', ''], trigFlow: ['Trig Flujo', ' L/m'], trigPress: ['Trig Pres', ' cmH₂O']
    };
    const bv = (id, key, vid, parse = Number, fmt = x => x) => document.getElementById(id).addEventListener('input', e => {
      const prevM = { ...sim.metrics }, oldVal = state.vent[key], newVal = parse(e.target.value);
      state.vent[key] = newVal;
      if (vid) document.getElementById(vid).textContent = fmt(newVal);
      if (key === 'trigType') {
        document.getElementById('trig-flow-wrap').classList.toggle('hidden', state.vent.trigType !== 'FLOW');
        document.getElementById('trig-press-wrap').classList.toggle('hidden', state.vent.trigType !== 'PRESSURE');
      }
      const [lbl, unit] = VENT_LABELS[key] || [key, ''];
      applyLiveChange(key, `${lbl}: ${fmt(oldVal)} → ${fmt(newVal)}${unit}`, oldVal, newVal, prevM, false);
    });
    bv('in-volume', 'volume', 'val-volume'); bv('in-rr', 'rr', 'val-rr'); bv('in-flow', 'flow', 'val-flow'); bv('in-pattern', 'pattern', null, x => x);
    bv('in-dp', 'dp', 'val-dp'); bv('in-pmax', 'pmax', 'val-pmax'); bv('in-ti', 'ti', 'val-ti', Number, x => x.toFixed(1));
    bv('in-rise', 'rise', 'val-rise', Number, x => x.toFixed(2)); bv('in-ps', 'ps', 'val-ps'); bv('in-cycle', 'cycle', 'val-cycle');
    bv('in-phigh', 'phigh', 'val-phigh'); bv('in-plow', 'plow', 'val-plow'); bv('in-thigh', 'thigh', 'val-thigh', Number, x => x.toFixed(1)); bv('in-tlow', 'tlow', 'val-tlow', Number, x => x.toFixed(2));
    bv('in-peep', 'peep', 'val-peep'); bv('in-fio2', 'fio2', 'val-fio2'); bv('in-ipause', 'ipause', 'val-ipause', Number, x => x.toFixed(1));
    bv('in-trig-type', 'trigType', null, x => x); bv('in-trig-flow', 'trigFlow', 'val-trig-flow'); bv('in-trig-press', 'trigPress', 'val-trig-press', Number, x => x.toFixed(1));

    const PAT_LABELS = {
      raw: ['Raw', ''], cst: ['Cst', ''], ccw: ['Ccw', ''], pes0: ['Pes0', ''], vd: ['VD/VT', ''], vda: ['VDA/VT', ''],
      shunt: ['Shunt', '%'], pmus: ['Pmus', ''], nrr: ['FR neural', ''], dur: ['Tmus', ' s'], leak: ['Fuga', '%'],
      secr: ['Secreciones', ''], peepResp: ['Resp. PEEP', ''], pos: ['Posición', ''], alt: ['Altitud', ' m'], metabolic: ['BE Metab.', '']
    };
    const bp = (id, key, vid, parse = Number, fmt = x => x) => document.getElementById(id).addEventListener('input', e => {
      const prevM = { ...sim.metrics }, oldVal = state.patient[key];
      const newVal = e.target.type === 'checkbox' ? e.target.checked : parse(e.target.value);
      state.patient[key] = newVal;
      if (vid) document.getElementById(vid).textContent = fmt(newVal);
      document.getElementById('sel-preset').value = 'custom';
      const [lbl, unit] = PAT_LABELS[key] || [key, ''];
      const pill = typeof newVal === 'boolean' ? `${lbl}: ${newVal ? 'ACTIVO' : 'OFF'}` : `${lbl}: ${fmt(oldVal)} → ${fmt(newVal)}${unit}`;
      applyLiveChange(key, pill, oldVal, newVal, prevM, false);
    });
    bp('p-sex', 'sex', null, x => x); bp('p-age', 'age', null); bp('p-height', 'height', null); bp('p-weight', 'weight', null); bp('p-temp', 'temp', null);
    bp('p-raw', 'raw', 'val-p-raw'); bp('p-cst', 'cst', 'val-p-cst'); bp('p-ccw', 'ccw', 'val-p-ccw'); bp('p-pes0', 'pes0', 'val-p-pes0');
    bp('p-vd', 'vd', 'val-p-vd', Number, x => x.toFixed(2)); bp('p-vda', 'vda', 'val-p-vda', Number, x => x.toFixed(2));
    bp('p-shunt', 'shunt', 'val-p-shunt'); bp('p-pmus', 'pmus', 'val-p-pmus'); bp('p-nrr', 'nrr', 'val-p-nrr'); bp('p-dur', 'dur', 'val-p-dur', Number, x => x.toFixed(1));
    bp('p-leak', 'leak', 'val-p-leak'); bp('p-secretions', 'secr', null, Boolean);
    bp('p-peep-resp', 'peepResp', null, x => x); bp('p-position', 'pos', null, x => x); bp('p-altitude', 'alt', null); bp('p-metabolic', 'metabolic', null);

    document.getElementById('btn-cisa').addEventListener('click', () => {
      const prevM = { ...sim.metrics };
      const dose = Math.max(2, Math.min(30, Number(document.getElementById('p-cisa-dose').value) || 15));
      state.pharma = { active: true, blockade: 0.05, timer: 0, duration: 10 + dose * 1.5, dose };
      updateUI();
      renderLiveImpact(`💉 Cisatracurio ${dose} mg (BNM)`, getClinicalWhy('cisa', 0, dose, sim.metrics), prevM, sim.metrics);
    });

    const ba = (id, key) => document.getElementById(id).addEventListener('change', e => state.alarms[key] = Number(e.target.value));
    ba('al-vol-min', 'volMin'); ba('al-vol-max', 'volMax'); ba('al-p-min', 'pMin'); ba('al-p-max', 'pMax');
    ba('al-f-min', 'fMin'); ba('al-f-max', 'fMax'); ba('al-spo2-min', 'spo2Min'); ba('al-spo2-max', 'spo2Max');
    ba('al-et-min', 'etMin'); ba('al-et-max', 'etMax'); ba('al-map-min', 'mapMin');

    document.getElementById('btn-export-xlg').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify({ simulator: 'VM-Sim-v2.0', timestamp: new Date().toISOString(), ventilator: state.vent, patient: state.patient, metrics: sim.metrics }, null, 2)], { type: 'application/json' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = `simulacion_vm_${state.vent.mode.toLowerCase()}.json`; a.click(); URL.revokeObjectURL(u);
    });

    const cw = document.getElementById('canvas-waveforms');
    cw.addEventListener('mousemove', e => { hoverX = e.clientX - cw.getBoundingClientRect().left; if (!state.running) drawWaveforms(); });
    cw.addEventListener('mouseleave', () => { hoverX = null; document.getElementById('cursor-readout').textContent = 'Pausa para inspeccionar valores'; if (!state.running) drawWaveforms(); });
    document.getElementById('btn-theme')?.addEventListener('click', () => { document.documentElement.classList.toggle('light'); window.dispatchEvent(new Event('themechange')); });
    window.addEventListener('themechange', renderCurrentView); window.addEventListener('resize', renderCurrentView);
  }

  function renderCurrentView() {
    if (state.view === 'waveforms') drawWaveforms();
    else if (state.view === 'loops') drawLoops();
    else if (state.view === 'abg') drawDavenport();
    else if (state.view === 'lung') updateLungAndFormulas();
  }

  let lastFrame = performance.now(), accum = 0, tick = 0;
  function loop(now) {
    const dt = Math.min(0.06, (now - lastFrame) / 1000.0); lastFrame = now;
    if (state.running) {
      accum += dt;
      while (accum >= DT) {
        stepPhysics(); accum -= DT; tick++;
        if (tick % 50 === 0) { updateGasAndHemodynamics(0.22); updateUI(); }
      }
      renderCurrentView();
    }
    requestAnimationFrame(loop);
  }

  const TIP_DICT = {
    // 6 Modes
    mode_vcv: ['A/C VCV', 'Ventilación Asistida/Controlada por Volumen', 'Fijas VT, FR y Flujo. El ventilador garantiza el volumen minuto, mientras la presión (Ppico/Pmeseta) varía según resistencia y compliance.'],
    mode_pcv: ['A/C PCV', 'Ventilación Asistida/Controlada por Presión', 'Fijas ΔP sobre PEEP, Ti y FR. Limita la presión alveolar con flujo desacelerante, pero el VT varía si cambia la mecánica pulmonar.'],
    mode_prvc: ['PRVC', 'Presión Regulada Controlada por Volumen', 'Modo dual adaptativo: el ventilador ajusta automáticamente la presión respiración a respiración para lograr tu VT objetivo con la mínima presión posible.'],
    mode_psv: ['PSV', 'Ventilación con Presión de Soporte', 'Modo espontáneo: el paciente inicia cada respiración y el ventilador asiste con presión PS hasta que el flujo cae al umbral de Cycling-off.'],
    mode_cpap: ['CPAP', 'Presión Positiva Continua en la Vía Aérea', 'Mantiene una presión basal constante (PEEP) sin asistencia inspiratoria; todo el trabajo ventilatorio lo hace el paciente.'],
    mode_aprv: ['APRV', 'Ventilación con Liberación de Presión (TCAV™)', 'CPAP alta prolongada (P-high / T-high) para reclutar alvéolos con liberaciones ultracortas (T-low) que lavan CO₂ sin colapsar el pulmón.'],
    // Header buttons
    btn_pause: ['PAUSA', 'Congelar Curvas en Vivo', 'Detiene el barrido temporal para pasar el mouse sobre las curvas y leer valores exactos punto por punto.'],
    btn_insp_hold: ['HOLD INSP', 'Pausa Teleinspiratoria (1.5 s)', 'Cierra válvulas al final de la inspiración (flujo = 0) para medir la presión alveolar estática real (Pmeseta) y la Driving Pressure (ΔP).'],
    btn_exp_hold: ['HOLD ESP', 'Oclusión Teleespiratoria (2.0 s)', 'Ocluye la salida al final de la espiración para revelar presión atrapada oculta: PEEPtot = PEEP + Auto-PEEP.'],
    btn_fluid: ['BOLO 500 mL', 'Expansión de Precarga con Cristaloide', 'Simula administrar 500 mL de volumen para recuperar retorno venoso, Gasto Cardíaco (CO) y MAP cuando PEEP/Auto-PEEP causan hipotensión.'],
    btn_theme: ['TEMA', 'Alternar Modo Claro / Oscuro', 'Cambia la paleta visual del monitor para sala UCI oscura o proyección en clase luminosa.'],
    btn_reset: ['RESET', 'Reiniciar Simulador a Basal', 'Restaura paciente sano intubado en VCV estándar (VT 500 mL, FR 14, PEEP 5, FiO₂ 21%).'],
    sel_preset: ['PERFIL', 'Escenario Fisiopatológico Preconfigurado', 'Carga pulmones reales (Sano, EPOC, Asma, SDRA Leve/Mod/Severo, COVID L/H, Obesidad) con su Cst, Raw, Shunt y Pes típicas.'],
    sel_async: ['ASINCRONÍAS', 'Escenarios de Asincronía Paciente-Ventilador', 'Reproduce automáticamente esfuerzos inefectivos, hambre de flujo, doble disparo, ciclado tardío o ciclado precoz para aprender a corregirlos.'],
    sel_window: ['VENTANA', 'Escala Temporal del Osciloscopio (7 / 15 / 30 s)', 'Elige cuántos segundos ves en pantalla: 7 s para ver detalle de cada ciclo; 30 s para tendencias y APRV.'],
    // 8 Bedside Monitor Cards
    m_spo2: ['SpO₂ / P/F', 'Saturación de Pulso y Relación PaO₂/FiO₂', 'SpO₂ mide O₂ unido a hemoglobina (meta UCI 92–98%). P/F (Kirby) clasifica severidad del SDRA (>300 normal, <100 severo).'],
    m_map: ['MAP / CO', 'Presión Arterial Media y Gasto Cardíaco', 'Acoplamiento cardiopulmonar: PEEP alta o Auto-PEEP comprimen el retorno venoso → caen CO (L/min) y MAP (meta ≥ 65 mmHg).'],
    m_ppeak: ['Ppico / Pmed', 'Presión Pico y Presión Media de Vía Aérea', 'Ppico suma presión resistiva + alveolar (meta < 35–40 cmH₂O). Pmed gobierna el reclutamiento y el impacto hemodinámico.'],
    m_pplat: ['Pmeseta / ΔP / PL', 'Presión Meseta, Driving Pressure y Transpulmonar', 'Pmeseta refleja presión alveolar estática (meta < 30). ΔP = Pmeseta − PEEPtot (meta < 15). PL = presión real que estira el pulmón.'],
    m_peep: ['PEEPtot / Auto', 'PEEP Total y PEEP Intrínseca (Atrapamiento)', 'PEEPtot = PEEP programada + Auto-PEEP. Si Auto-PEEP > 2 cmH₂O hay hiperinsuflación dinámica (falta tiempo espiratorio).'],
    m_vte: ['VTe / mL/kg', 'Volumen Corriente Espirado y Peso Predicho (IBW)', 'Volumen real que sale del paciente en cada ciclo. Meta protectora: 6–8 mL/kg IBW (4–6 mL/kg en SDRA). Si VTe < VTi hay fuga.'],
    m_ve: ['VE / f / I:E / τ', 'Volumen Minuto, Frecuencia, Relación I:E y Constante τ', 'VE = VTe × FR gobierna el lavado de CO₂. τ = Raw × Cst define cuánto tarda el pulmón en vaciarse (requiere ~3τ).'],
    m_ph: ['ABG pH / CO₂ / O₂', 'Resumen Rápido de Gasometría Arterial', 'pH normal 7.35–7.45, PaCO₂ 35–45 mmHg, PaO₂ 75–100 mmHg. Abre la pestaña Gasometría para ver los termómetros y el mapa ácido-base.'],
    // Views & Waveform overlays
    tab_wave: ['CURVAS', 'Osciloscopio de Curvas en Tiempo Real (200 Hz)', 'Muestra Paw, Flujo, Volumen y Capnografía (EtCO₂) sincronizados para diagnosticar mecánica y asincronías al instante.'],
    tab_loops: ['BUCLES', 'Lazos Presión-Volumen (P-V) y Flujo-Volumen (F-V)', 'P-V muestra compliance (pendiente), resistencia (histéresis) y fugas; F-V muestra obstrucción en cuchara, Auto-PEEP y secreciones.'],
    tab_abg: ['GASOMETRÍA', 'Visor Intuitivo de Gases y Mapa de 4 Cuadrantes', 'Termómetros visuales con zona verde normal, diagnóstico ácido-base automático y guía de lectura en 3 pasos.'],
    tab_lung: ['PULMÓN', 'Animación Pulmonar y Ecuaciones en Vivo', 'Visualiza expansión alveolar, diafragma (Pmus), zona de seguridad VILI y el cálculo paso a paso de todas las fórmulas.'],
    ov_palv: ['Palv', 'Presión Alveolar Interna (Línea Punteada)', 'Presión real dentro de los alvéolos; su diferencia con Paw equivale a la caída de presión resistiva en la vía aérea (Raw × Flujo).'],
    ov_pes: ['Pes', 'Presión Esofágica (Sonda Pleural)', 'Estima la presión pleural / pared torácica. Clave en obesidad o hipertensión intraabdominal para calcular la presión transpulmonar (PL = Paw − Pes).'],
    ov_pmus: ['Pmus', 'Presión Muscular Inspiratoria (Drive Neural)', 'Esfuerzo generado por el diafragma del paciente. Permite detectar esfuerzos inefectivos, doble disparo y hambre de flujo.'],
    ov_capno: ['EtCO₂', 'Capnografía Volumétrica / Temporal', 'Mide el CO₂ exhalado en cada ciclo. Normal 35–45 mmHg; pendiente en "aleta de tiburón" indica obstrucción (EPOC/asma).'],
    ov_zone: ['ZONA SEGURA', 'Banda Visual de Volumen Protector (mL/kg IBW)', 'Dibuja una franja verde sobre la curva de Volumen para ver al instante si estás en 6–8 mL/kg (estándar) o 4–6 mL/kg (SDRA).'],
    leg_paw: ['Paw', 'Presión en la Vía Aérea (cmH₂O)', 'Presión medida en la pieza en Y del circuito. Incluye el componente resistivo (tubo/bronquios) + elástico alveolar.'],
    leg_flow: ['FLUJO', 'Flujo Inspiratorio (+) y Espiratorio (−) (L/min)', 'Arriba de cero entra aire al pulmón; abajo de cero sale. Si no regresa a cero antes del próximo ciclo hay Auto-PEEP.'],
    leg_vol: ['VOL', 'Volumen Pulmonar Relativo del Ciclo (mL)', 'Muestra el aire que entra y sale en cada respiración; si la curva no vuelve a cero existe fuga de circuito o atrapamiento.'],
    loop_pv: ['BUCLE P–V', 'Lazo Presión–Volumen', 'Pendiente vertical = buena compliance; acostado = pulmón rígido; "pico de loro" = sobredistensión; base abierta = fuga.'],
    loop_fv: ['BUCLE F–V', 'Lazo Flujo–Volumen', 'Concavidad espiratoria ("cuchara") = broncoespasmo/EPOC; no toca flujo 0 al final = Auto-PEEP; serrucho = secreciones.'],
    lung_anim: ['PULMÓN VIVO', 'Animación de Expansión y Diafragma', 'Cambia de color a verde (protector), ámbar (precaución) o rojo (riesgo VILI si Pmeseta > 30, ΔP > 15 o VT > 8.5 mL/kg).'],
    live_formulas: ['ECUACIONES', 'Inspector Fisiológico en Tiempo Real', 'Desglosa la ecuación del movimiento, presión transpulmonar, constante de tiempo τ, Poder Mecánico y acoplamiento cardiopulmonar con los datos actuales.'],
    clinical_tutor: ['TUTOR CLÍNICO', 'Asistente Didáctico Automático', 'Detecta en tiempo real VILI, Auto-PEEP, hipoxemia, hipotensión, fugas o asincronías y sugiere la maniobra correctiva exacta.'],
    // Right Panel Tabs & Live Feed
    pan_vent: ['VENTILADOR', 'Pestaña 1: Perillas del Ventilador', 'Ajusta los parámetros programables del modo activo (VT, FR, ΔP, PEEP, FiO₂, APRV, Trigger) y observa el impacto en vivo.'],
    pan_patient: ['PACIENTE', 'Pestaña 2: Mecánica Pulmonar y Perturbaciones', 'Modifica Cst, Raw, Shunt, VD/VT, Pmus, fugas, secreciones, Prono, Altitud, estado metabólico o aplica Cisatracurio.'],
    pan_mech: ['PODER / ALARMAS', 'Pestaña 3: Poder Mecánico, Destete y Alarmas', 'Libro contable de los 5 componentes de Poder Mecánico (J/min), índices de destete (P0.1, RSBI, WOB) y límites de alarma.'],
    live_feed: ['EFECTO EN VIVO', 'Panel de Causa → Efecto Inmediato', 'Cada vez que mueves un control, ordena 1–2–3–4 qué subió, qué bajó (antes → ahora) y por qué ocurrió, iluminando las tarjetas del monitor superior.'],
    // Ventilator controls
    v_vt: ['VT', 'Volumen Corriente Objetivo (mL)', 'Volumen de aire por ciclo en VCV/PRVC. Meta protectora: 6–8 mL/kg de peso predicho (4–6 mL/kg en SDRA).'],
    v_rr: ['FR', 'Frecuencia Respiratoria Programada (rpm)', 'Ciclos mandatorios por minuto. Subirla lava CO₂, pero si excede el tiempo espiratorio (Te < 3τ) genera Auto-PEEP.'],
    v_flow: ['FLUJO', 'Flujo Inspiratorio Pico (L/min)', 'Velocidad de entrada del aire en VCV. Más flujo acorta Ti y da más tiempo espiratorio, a costa de mayor Ppico.'],
    v_pattern: ['ONDA FLUJO', 'Patrón de Flujo en VCV', 'Cuadrada mantiene flujo constante; Desacelerante (rampa) baja Ppico y mejora distribución intrapulmonar.'],
    v_dp: ['ΔP (PCV)', 'Presión Inspiratoria sobre PEEP (cmH₂O)', 'Gradiente que impulsa el aire en PCV. Presión total inspiratoria = PEEP + ΔP. Meta segura: ΔP < 15 cmH₂O.'],
    v_pmax: ['Pmax', 'Techo de Presión de Seguridad (PRVC)', 'Límite máximo que el algoritmo PRVC no superará al ajustar automáticamente la presión para alcanzar el VT objetivo.'],
    v_ti: ['Ti', 'Tiempo Inspiratorio (s)', 'Duración de la fase inspiratoria en PCV/PRVC. Alargarlo eleva Pmed y oxigenación, pero acorta el tiempo espiratorio (Te).'],
    v_ps: ['PS', 'Presión de Soporte sobre PEEP (cmH₂O)', 'Asistencia de presión en modo espontáneo PSV para reducir trabajo muscular (WOB) y asegurar VTe adecuado.'],
    v_rise: ['RISE TIME', 'Tiempo de Subida / Presurización (s)', 'Qué tan rápido alcanza la presión objetivo al inicio del ciclo. Más rápido (0.05–0.10 s) calma hambre de flujo en pacientes con alto drive.'],
    v_cycle: ['CYCLING-OFF', 'Sensibilidad Espiratoria / Esens (% Flujo Pico)', 'En PSV define cuándo termina la inspiración. Normal 25%; subir a 40–55% en EPOC evita ciclado tardío y atrapamiento.'],
    v_phigh: ['P-HIGH', 'Presión Alta Sostenida en APRV (cmH₂O)', 'Presión de reclutamiento alveolar continuo (similar a Pmeseta). Habitual: 20–30 cmH₂O.'],
    v_plow: ['P-LOW', 'Presión Baja de Liberación en APRV (cmH₂O)', 'En TCAV™ se fija en 0 cmH₂O para maximizar PEF y vaciado rápido; el reclutamiento se protege con un T-low breve.'],
    v_thigh: ['T-HIGH', 'Tiempo en Presión Alta en APRV (s)', 'Duración de la fase de reclutamiento (85–90% del ciclo, típico 4–6 s). Permite respiración espontánea superpuesta.'],
    v_tlow: ['T-LOW', 'Tiempo de Liberación en APRV (s)', 'Pausa espiratoria ultracorta (típico 0.35–0.70 s) titulada para cortar el flujo espiratorio entre 50–75% del PEF.'],
    v_aprv_pef: ['% PEF', 'Corte Espiratorio TCAV™ (Meta 50–75%)', 'Porcentaje del Flujo Espiratorio Pico al terminar T-low. <50% colapsa alvéolos; 50–75% logra reclutamiento estable con lavado de CO₂.'],
    v_peep: ['PEEP', 'Presión Positiva al Final de la Espiración (cmH₂O)', 'Evita el colapso alveolar (atelectrauma) y recluta shunt. Exceso de PEEP causa sobredistensión, espacio muerto e hipotensión (cae MAP).'],
    v_fio2: ['FiO₂', 'Fracción Inspirada de Oxígeno (%)', 'Porcentaje de O₂ en el gas inspirado (21% aire ambiental hasta 100%). Sube PaO₂/SpO₂ rápido; intentar titular ≤ 60% si es posible.'],
    v_ipause: ['PAUSA INSP', 'Pausa Inspiratoria Automática (s)', 'Añade un breve alto a flujo cero en cada ciclo para ver Pmeseta de forma continua en la curva de presión.'],
    v_trig: ['TRIGGER', 'Sensibilidad de Disparo del Ventilador', 'Umbral de flujo (L/min) o presión (cmH₂O) que debe generar el paciente para iniciar una respiración asistida.'],
    // Patient panel controls
    p_anthro: ['ANTROPOMETRÍA', 'Sexo, Edad, Talla y Peso', 'La Talla y el Sexo determinan el Peso Predicho (IBW) para calcular mL/kg protectores; el Peso y Temp modifican VCO₂ y CO.'],
    p_temp: ['TEMP', 'Temperatura Corporal (°C)', 'La fiebre eleva producción de CO₂ (VCO₂) y desplaza la curva de disociación de la hemoglobina a la derecha.'],
    p_ibw: ['IBW / IMC', 'Peso Corporal Predicho e Índice de Masa Corporal', 'IBW (fórmula ARDSNet) es la referencia correcta para fijar VT en mL/kg, incluso en pacientes obesos.'],
    p_raw: ['Raw', 'Resistencia de la Vía Aérea (cmH₂O/L/s)', 'Normal intubado 6–10; EPOC/asma/secreciones 20–40. Eleva Ppico − Pmeseta y prolonga el vaciado espiratorio (τ).'],
    p_cst: ['Cst', 'Distensibilidad Estática del Sistema Respiratorio (mL/cmH₂O)', 'Normal 50–80; SDRA 15–35 (pulmón rígido); EPOC enfisematoso 80–120. Relación ΔV / ΔP.'],
    p_ccw: ['Ccw', 'Distensibilidad de la Pared Torácica (mL/cmH₂O)', 'Normal ~150–200. Baja en obesidad mórbida, edema o hipertensión intraabdominal, elevando Pmeseta sin subir tanto PL.'],
    p_pes0: ['Pes basal', 'Presión Esofágica Teleespiratoria (cmH₂O)', 'Aproxima la presión pleural basal. Si Pes basal > PEEP existe riesgo de colapso alveolar por compresión extrínseca.'],
    p_vd: ['VD / VT', 'Fracción de Espacio Muerto Fisiológico', 'Normal 0.25–0.35. Aire ventilado que no hace intercambio gaseoso; si sube >0.55 exige más VE para evitar hipercapnia.'],
    p_vda: ['VDA / VT', 'Espacio Muerto Anatómico (Vía Aérea de Conducción)', 'Volumen de tráquea/bronquios/tubo sin alvéolos; determina el retraso inicial de la onda de capnografía (EtCO₂).'],
    p_shunt: ['Qs / Qt', 'Shunt Intrapulmonar Basal (%)', 'Sangre que perfunde alvéolos colapsados o llenos de líquido sin oxigenarse. Causa hipoxemia refractaria que requiere PEEP/Prono.'],
    p_pmus: ['Pmus', 'Fuerza Muscular Inspiratoria del Paciente (cmH₂O)', '0 = paciente pasivo/sedado; 5–12 = esfuerzo fisiológico; >18 = esfuerzo vigoroso (riesgo P-SILI y hambre de flujo).'],
    p_nrr: ['FR NEURAL', 'Frecuencia Respiratoria Propia del Paciente (rpm)', 'Ritmo del centro respiratorio cerebral. Si supera la FR del ventilador dispara respiraciones asistidas o asincronías.'],
    p_dur: ['Tmus', 'Duración del Esfuerzo Neural (s)', 'Tiempo que dura la contracción diafragmática. Si Tmus > Ti del ventilador ocurre doble disparo (breath stacking).'],
    p_leak: ['FUGA', 'Fuga del Circuito o Balón del Tubo (%)', 'Pérdida de volumen que hace VTe < VTi, abre el bucle P–V y puede impedir el ciclado normal en PSV.'],
    p_secr: ['SECRECIONES', 'Secreciones en Vía Aérea (Diente de Sierra)', 'Genera oscilaciones de alta frecuencia en la curva de flujo y bucle F–V que indican necesidad de aspiración.'],
    p_peep_resp: ['RESP. PEEP', 'Reclutabilidad Alveolar frente a PEEP', 'Define si el paciente responde al subir PEEP bajando Shunt, mejorando Compliance o ambos (y sobredistendiendo si te pasas).'],
    p_pos: ['POSICIÓN', 'Decúbito Supino vs Prono', 'El decúbito Prono en SDRA recluta unidades dorsales, reduce el Shunt ~28% y mejora la oxigenación (P/F).'],
    p_alt: ['ALTITUD', 'Presión Barométrica (PB en mmHg)', 'A mayor altitud cae PB y disminuye PAO₂ disponible en el alvéolo para la misma FiO₂.'],
    p_metab: ['BE METAB', 'Estado Ácido-Base Metabólico (Exceso de Base)', 'Simula acidosis metabólica (BE negativo, ej. sepsis/lactato) o alcalosis metabólica (BE positivo) sobre el pH y HCO₃⁻.'],
    p_cisa: ['NMBA', 'Cisatracurio (Bloqueador Neuromuscular)', 'Suprime temporalmente el esfuerzo muscular (Pmus → 0) para resolver asincronías severas en SDRA.'],
    // Panel 3 Power & Weaning
    adv_mp: ['MP TOTAL', 'Poder Mecánico Total (J/min · Gattinoni)', 'Energía total transferida por el ventilador al pulmón cada minuto. Umbral de seguridad protectora: < 12–17 J/min.'],
    adv_mp_el: ['MP ESTÁT / TIDAL', 'Poder Elástico Estático (PEEP) y Dinámico (ΔP)', 'Separa cuánta energía proviene de mantener la PEEP basal frente a la energía cíclica de distender con el volumen corriente.'],
    adv_mp_res: ['MP RES / PL', 'Poder Resistivo y Transpulmonar (J/min)', 'Energía disipada en vencer Raw (flujo/tubo) y energía real absorbida por el parénquima pulmonar (PL).'],
    adv_tau: ['τ / Pres', 'Constante de Tiempo (Raw × Cst) y Presión Resistiva', 'El pulmón necesita ~3τ segundos para vaciar el 95% del aire. Pres = Ppico − Pmeseta mide obstrucción de vía aérea.'],
    adv_pes: ['Pes,ee / PL,plat', 'Presión Esofágica y Transpulmonar de Meseta', 'PL,plat = Pmeseta − Pes,ei refleja el estrés alveolar real (meta < 20–25 cmH₂O), descontando rigidez de la pared torácica.'],
    adv_leak: ['VTi / FUGA', 'Volumen Inspirado vs Porcentaje de Fuga', 'Compara volumen entregado (VTi) contra volumen recuperado (VTe) para detectar fugas de cuff o circuito.'],
    adv_p01: ['P0.1 / RSBI', 'Drive Inspiratorio (cmH₂O) e Índice de Tobin (f/VT)', 'P0.1 normal 1.5–3.5 cmH₂O (>4 = esfuerzo excesivo). RSBI < 105 rpm/L predice éxito en prueba de destete/extubación.'],
    adv_wob: ['WOB / PTP', 'Trabajo Respiratorio (J/L) y Producto Presión-Tiempo', 'Cuantifican el gasto energético muscular del paciente; WOB normal 0.3–0.6 J/L (>1.0 riesgo de fatiga diafragmática).'],
    adv_fluids: ['FLUIDOS', 'Balance Acumulado de Bolos de Cristaloide', 'Registra los bolos de 500 mL administrados para sostener precarga y MAP frente a presión intratorácica alta.'],
    adv_alarms: ['ALARMAS', 'Límites de Seguridad del Monitor', 'Ajusta umbrales de Volumen, Presión, FR, SpO₂, EtCO₂ y MAP; al violarse aparece la barra roja superior.'],
    btn_export: ['EXPORTAR', 'Descargar Registro de Simulación (.json)', 'Guarda un archivo JSON con todos los parámetros del ventilador, paciente y métricas actuales para análisis o docencia.'],
    // ABG View
    abg_ph: ['pH', 'Acidez / Alcalinidad Arterial', 'Normal: 7.35–7.45. Menor a 7.35 = Acidemia (exceso de ácido o CO₂); mayor a 7.45 = Alcalemia.'],
    abg_paco2: ['PaCO₂', 'Presión Arterial de CO₂ (Ventilación)', 'Normal: 35–45 mmHg. Refleja qué tan bien ventila el pulmón: sube si hipoventila o hay Auto-PEEP/espacio muerto; baja si hiperventila.'],
    abg_hco3: ['HCO₃⁻', 'Bicarbonato Plasmático (Metabólico)', 'Normal: 22–26 mEq/L. Regulado por el riñón: baja en acidosis metabólica y sube en alcalosis metabólica o compensación crónica.'],
    abg_pao2: ['PaO₂', 'Presión Arterial de Oxígeno (mmHg)', 'Normal: 75–100 mmHg a nivel del mar. Mide el O₂ disuelto en sangre; cae en hipoxemia por Shunt o baja FiO₂.'],
    abg_sao2: ['SaO₂', 'Saturación Arterial de Hemoglobina (%)', 'Porcentaje de hemoglobina cargada con O₂. Objetivo UCI general: 92–98%.'],
    abg_pf: ['PaO₂/FiO₂', 'Índice de Kirby (Severidad SDRA / Berlín)', '>300 normal · 200–300 SDRA leve · 100–200 SDRA moderado · <100 SDRA severo.'],
    abg_be: ['BE', 'Exceso de Base (mEq/L)', 'Normal: -2 a +2 mEq/L. Cuantifica el componente puramente metabólico: negativo = acidosis metabólica; positivo = alcalosis metabólica.'],
    abg_paet: ['P(a-et)CO₂', 'Gradiente PaCO₂ − EtCO₂ (ΔCO₂)', 'Normal ≤ 5 mmHg. Si supera 12–15 mmHg alerta de Espacio Muerto alveolar aumentado (sobredistensión / Zona 1) o bajo gasto cardíaco.'],
    abg_pao2_alv: ['PAO₂', 'Presión Alveolar de Oxígeno (mmHg)', 'Oxígeno disponible dentro del alvéolo según la ecuación del gas alveolar: FiO₂ × (PB − 47) − PaCO₂ / 0.8.'],
    abg_aa: ['Grad. A-a', 'Gradiente Alvéolo-Arterial (PAO₂ − PaO₂)', 'Normal < 15–20 mmHg. Cuando es alto indica trastorno real del intercambio gaseoso (Shunt o alteración V/Q), no solo hipoventilación.'],
    abg_davenport: ['MAPA AB', 'Mapa Ácido-Base de 4 Cuadrantes', 'Ubica el punto del paciente según pH (horizontal) y HCO₃⁻ (vertical): el recuadro verde es lo normal; cada esquina muestra el trastorno exacto.'],
    gas_color_mode: ['ALERTA', 'Modo de Alerta de Colores en Gasometría', 'Con colores: Verde = normal, Naranja = alterado leve/moderado, Rojo = crítico. Sin colores: ideal para evaluar estudiantes sin pistas visuales.'],
    font_size: ['TEXTO', 'Tamaño de Letra (A / A+ / A++)', 'Aumenta o reduce el tamaño de todos los textos, tarjetas y controles del simulador para lectura cómoda o proyección en clase.']
  };
  const pop = document.getElementById('hover-popover'), hpS = document.getElementById('hp-sigla'), hpT = document.getElementById('hp-title'), hpB = document.getElementById('hp-body');
  let activeTip = null;
  function posPop(cx, cy) {
    if (!pop || pop.classList.contains('hidden')) return;
    const pad = 14, vw = window.innerWidth || 1280, vh = window.innerHeight || 720, w = pop.offsetWidth || 290, h = pop.offsetHeight || 96;
    pop.style.left = `${Math.round(cx + pad + w + 8 > vw ? Math.max(8, cx - w - pad) : cx + pad)}px`;
    pop.style.top = `${Math.round(cy + pad + h + 8 > vh ? Math.max(8, cy - h - pad) : cy + pad)}px`;
  }
  document.addEventListener('mouseover', e => {
    const t = e.target?.closest?.('[data-tip]');
    const entry = t && TIP_DICT[t.getAttribute('data-tip')];
    if (entry && pop) { activeTip = t; hpS.textContent = entry[0]; hpT.textContent = entry[1]; hpB.textContent = entry[2]; pop.classList.remove('hidden'); posPop(e.clientX || 200, e.clientY || 200); }
    else if (activeTip && pop) { activeTip = null; pop.classList.add('hidden'); }
  });
  document.addEventListener('mousemove', e => { if (activeTip) posPop(e.clientX || 200, e.clientY || 200); });
  document.addEventListener('mouseout', e => { if (activeTip && !e.relatedTarget?.closest?.('[data-tip]') && pop) { activeTip = null; pop.classList.add('hidden'); } });

  document.getElementById('sel-gas-color')?.addEventListener('change', () => updateUI());
  document.getElementById('btn-gas-toggle')?.addEventListener('click', e => {
    const b = document.getElementById('gas-live-body');
    if (!b) return;
    const hid = b.classList.toggle('hidden');
    e.target.textContent = hid ? '+' : '−';
  });
  document.getElementById('card-m-ph')?.addEventListener('click', () => {
    const b = document.getElementById('gas-live-body');
    const t = document.getElementById('btn-gas-toggle');
    if (b && b.classList.contains('hidden')) { b.classList.remove('hidden'); if (t) t.textContent = '−'; }
    document.getElementById('gas-live-card')?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
  });

  function applyFontSize(sz) {
    const mode = (sz === 'lg' || sz === 'xl') ? sz : 'md';
    document.documentElement.classList.remove('fs-lg', 'fs-xl');
    if (mode === 'lg') document.documentElement.classList.add('fs-lg');
    else if (mode === 'xl') document.documentElement.classList.add('fs-xl');
    document.querySelectorAll('.fs-btn').forEach(b => { b.dataset.active = b.dataset.fs === mode ? 'true' : 'false'; });
    try { localStorage.setItem('vm_font_size', mode); } catch (_) {}
    renderCurrentView();
  }
  document.querySelectorAll('.fs-btn').forEach(b => b.addEventListener('click', () => applyFontSize(b.dataset.fs)));
  try { const savedFs = localStorage.getItem('vm_font_size'); if (savedFs) applyFontSize(savedFs); } catch (_) {}

  bindEvents(); syncControlsFromState(); prewarmSimulation(14); updateUI(); renderCurrentView(); requestAnimationFrame(loop);
})();
</script>
<script src="./assets/vm-controls-engine.js"></script>
</body>
</html>

```


## 9.7 data/simuladores_catalogo.json (164 líneas)

_Catálogo Estructurado JSON de los 8 Ecosistemas / 9 Simuladores Externos Auditados_

```json
{
  "generated_at": "2026-12-16",
  "repository": "frverao-max/ventilacion-mecanica-lab",
  "total_ecosystems": 8,
  "total_interactive_web_simulators": 9,
  "simulators": [
    {
      "id": "xlung",
      "name": "xLung Live / Classic",
      "urls": [
        "https://xlung.net/en/simulators",
        "https://trainer.xlung.net/xlung/demo?lang=en",
        "https://simulators.xlung.net/en/xlung/demo"
      ],
      "engine": "Server-side RC mechanics + Berggren Shunt + Davenport Acid-Base",
      "modes": ["VCV", "PCV", "PSV", "CPAP"],
      "presets_count": 11,
      "asynchrony_scenarios": [
        "Simple ineffective efforts",
        "Flow starvation in VCV",
        "Double triggering in VCV",
        "Late cycling + ineffective efforts (COPD PSV)",
        "Early/premature cycling in PCV"
      ],
      "unique_features": [
        "Davenport Acid-Base Nomogram",
        "6 Altitudes (-394m to 3640m)",
        "7 Metabolic disorder levels",
        "Supine vs Prone position",
        "PEEP Response (OFF/Shunt/Compliance/Both)",
        "Xpharma Cisatracurium bolus (0-30 mg)",
        "8 configurable alarms + simulation.xlg JSON schema"
      ]
    },
    {
      "id": "rtmaven",
      "name": "RTMaven Mechanical Ventilator Simulator",
      "urls": ["https://sim.rtmaven.com/", "https://sim.rtmaven.com/docs"],
      "engine": "Single-compartment RC + Imposed Exp R + Ccw + EFL (Pcrit, k) + 8-region EIT",
      "modes": ["VC", "PC", "PRVC", "PS", "PAV", "APRV"],
      "presets_count": 6,
      "scenarios_count": 14,
      "unique_features": [
        "Esophageal (Pes) & Transpulmonary (PL) pressure monitoring",
        "Active Expiration (ΔPga)",
        "Reverse Triggering (1:1, 1:2, 1:3 entrainment)",
        "Expiratory Flow Limitation (Airway Collapse vs Bronchospasm)",
        "Stress Index, UIP, AOP, Recruited Volume (R/I ratio)",
        "Electrical Impedance Tomography (EIT), Pendelluft % VT, PEEP trial"
      ]
    },
    {
      "id": "smv_vento",
      "name": "SMV Vento (Society of Mechanical Ventilation)",
      "urls": ["https://societymechanicalventilation.org/simulators/", "https://smvventsim-kuycscfm.manus.space/"],
      "engine": "50 Hz RC mechanics + 5-component Mechanical Power + Sigmoid Quasi-Static P-V",
      "modes": ["VCV", "PCV", "PSV", "ASV", "APRV", "SIMV"],
      "presets_count": 3,
      "dyssynchronies": [
        "Normal", "Missed Trigger", "Delayed Trigger", "Auto-Trigger",
        "Early Trigger", "Double Trigger", "Early Cycling", "Delayed Cycling", "Expiratory Work"
      ],
      "unique_features": [
        "5-Component Mechanical Power Ledger (Static, Tidal, Resistive, Exp, PL)",
        "Interactive Quasi-Static P-V Maneuver with LIP, UIP & ΔV Hysteresis cursor",
        "6 simultaneous 50 Hz curves (Paw, Flow, Vol, Pmus, Pes, PL)",
        "CSV Waveform Export"
      ]
    },
    {
      "id": "ben_fabry",
      "name": "Ben Fabry Mechanical Ventilation & Bronchoscopy",
      "urls": ["https://fabrylab.github.io/Bronchoscopy/"],
      "engine": "Nonlinear ETT + Bronchoscope annular resistance + Demand-flow PID controller",
      "modes": ["PC (Spontaneous)", "VC"],
      "unique_features": [
        "Endotracheal tube inner diameter (6-10 mm)",
        "Bronchoscope outer diameter (3.7-6.0 mm)",
        "Airway Pressure vs Tracheal Pressure separation",
        "PEEP valve resistance, PID integral gain & cutoff frequency"
      ]
    },
    {
      "id": "icu360",
      "name": "ICU 360 Ventilator OS",
      "urls": ["https://icu360.in/tools/ventilator-os"],
      "engine": "5-Lobe Regional Lung Model + Series Chest Wall Compliance (1/Crs = 1/CL + 1/Ccw)",
      "modes": ["VC-A/C", "PC-A/C"],
      "presets_count": 5,
      "unique_features": [
        "5 independent regional lobe aeration sliders (RU/RM/RL/LU/LL)",
        "2D/3D regional lung visualization + Right Pneumothorax / Mainstem intubation",
        "5 ms step scrubbing (0.25x to 4x)",
        "Strict validity checks for Pplat and Raw"
      ]
    },
    {
      "id": "canvent",
      "name": "Vanderbilt CANVENT / SAVE-ME Project",
      "urls": ["https://math.vanderbilt.edu/crookeps/CANVENT/upload.html"],
      "engine": "Excel VBA Nonlinear ODE (dt = 0.01s) + Multicompartment Gas Exchange + Cardiovascular coupling",
      "modes": ["VCV", "PCV"],
      "virtual_patients": 100,
      "archetypes": ["Recruitable", "Asthma", "COPD", "Restrictive", "Unrecruitable"],
      "unique_features": [
        "Explicit Cardiopulmonary coupling (CO, MAP, SvO2)",
        "Fluid bolus intervention for PEEP/Auto-PEEP hypotension",
        "Asymmetric Inspiratory vs Expiratory Resistance (Rexp > Rinsp)",
        "4-axis simultaneous clinical goal assessment (SpO2, pH, MAP, Pplat)"
      ]
    },
    {
      "id": "venteducation",
      "name": "VentEducation / VentSim",
      "urls": ["https://venteducation.com/#/"],
      "engine": "Single-compartment RC + Content-based Shunt + Pressure-dependent orifice leak",
      "modes": [
        "VC-AC", "PC-AC", "Adaptive PC", "SIMV-VC", "SIMV-PC", "PSV",
        "APRV", "HFOV", "Adaptive SV", "Neural", "Prop Assist",
        "CPAP", "Bilevel", "VAPS"
      ],
      "presets_count": 16,
      "scenarios_count": 15,
      "lessons_count": 45,
      "unique_features": [
        "Widest mode coverage (14 modes: 11 invasive + 3 NIV)",
        "Perturbations: Secretions (sawtooth), Circuit leak %, Bronchodilator %, Disconnect & sensor faults",
        "45 guided Vent Academy lessons across 12 units"
      ]
    },
    {
      "id": "tracingsmd",
      "name": "TracingsMD MV Simulator",
      "urls": ["https://www.tracingsmd.com/ventilator/simulator/"],
      "engine": "Kitware Pulse Physiology Engine 4.3.2 (50 Hz native whole-body physiology)",
      "modes": ["VC-CMV", "PC-CMV", "PC (VT target)"],
      "presets_count": 6,
      "unique_features": [
        "Fast-forward physiological equilibration (+2, +5, +10 min / settle)",
        "Realistic CO2 (20 min) vs O2 (5 min) equilibration kinetics",
        "Simulated 30s ABG analyzer draw with Lactate, BE, A-a, PaCO2-EtCO2",
        "Absolute Lung Volume (FRC) + Dynamic Alveolus View + Baroreflex HR compensation"
      ]
    },
    {
      "id": "open_vent_sim",
      "name": "Open Vent Sim v3.12.0 (MIT Open Source)",
      "urls": ["https://github.com/fedebarra/open-vent-sim"],
      "engine": "Deterministic 200 Hz ODE + Starling EFL + 8-slice EIT + 3-compartment Riley Gas Exchange (Cipulli 2026)",
      "environments": ["anestesia", "invasiva", "niv", "alto-flusso"],
      "modes": ["VC", "PC", "PRVC", "PS", "SIMV", "CPAP", "PAV+", "NEURO (EAdi/NAVA)", "AF (HFNC)"],
      "presets_count": 8,
      "additive_mechanics_pictures": 8,
      "published_cases_count": 9,
      "unique_features": [
        "Open-source TypeScript codebase (MIT, Advances in Simulation 2026)",
        "4 machines in 1: Anesthesia workstation (Sevo/Des/Iso/N2O/APL/Soda lime), Invasive ICU, NIV (>95% leak auto-pause), High-Flow Oxygen (ROX index)",
        "NEURO (NAVA) with 4-lead esophageal ECG catheter placement, NME & phrenic nerve lesion",
        "RAMIC-I real ICU asynchrony clusters + cough mechanics + LAN classroom instructor console",
        "Cipulli 2026 dead space model (shunt effect on PaCO2, negative VD/VT in severe asthma, PEEP-dependent Fowler dead space)"
      ]
    }
  ]
}

```


## 9.8 data/experimentos_respuestas.csv (52 líneas)

_Dataset Empírico Completo #1 — 51 Corridas Entrada → Salida en Simuladores Externos_

```csv
simulator,experiment_id,scenario_or_change,mode,vt_set_or_obs_ml,rr_bpm,peep_set,ppeak_cmh2o,pplat_cmh2o,autopeep_cmh2o,ve_lmin,ph,paco2_mmhg,pao2_mmhg,spo2_pct,key_physiological_finding
xLung,XL-1,Normal passive baseline,VCV,500,14,5,17.4,13.4,0.0,7.00,7.40,38,86,97,Exact RC balance: Pres=4.0 dP=8.4
xLung,XL-2,COPD with Auto-PEEP,VCV,500,20,5,27.4,14.9,5.5,7.50,7.32,49,80,95,Tau=2.5s > Te=1.5s produces dynamic hyperinflation
xLung,XL-3,Severe ARDS PCV,PCV,275,20,12,28.0,27.0,0.0,6.10,7.30,52,45,76,40% shunt causes refractory hypoxemia P/F=74
xLung,XL-4,Normal with effort PSV,PSV,579,15,5,15.0,,0.0,8.25,7.46,32,89,97,Patient-triggered flow-cycled mild hyperventilation
RTMaven,RM-0,Normal VC baseline,VC,500,24,5,25.0,15.5,0.0,12.0,,,,,C=50 R=10 Rimp=4 I:E 1:3.4
RTMaven,RM-1,Increase VT 500->700,VC,690,24,5,30.0,21.0,0.0,16.4,,,,,Higher elastic load shifts Pplat +5.5
RTMaven,RM-2,Increase RR 24->35,VC,433,35,5,26.0,18.0,1.0,15.1,,,,,Dynamic hyperinflation raises PEEPtot and Pplat
RTMaven,RM-3,Increase Flow 60->90,VC,511,24,5,30.0,16.0,0.0,12.2,,,,,+5 cmH2O resistive PIP with Pplat unchanged
RTMaven,RM-4,Increase PEEP 5->15,VC,490,24,15,35.0,26.0,0.0,11.6,,,,,Linear +10 cmH2O shift in PIP and Pplat
RTMaven,RM-5,Switch to PC (12 over 5),PC,451,24,5,17.0,,0.0,10.7,,,,,Square Paw decelerating flow
RTMaven,RM-6,Switch to APRV 25/0 4.5/0.5,APRV,654,16,0,26.0,,3.0,7.8,,,,,PEF 107 End-flow 47% Pmean 22.7
RTMaven,RM-7,ARDS Severe (C=20 R=12),VC,500,24,5,41.0,30.0,0.0,,,,,,Driving pressure jumps from 10 to 25
RTMaven,RM-8,Asthma Severe EFL (R=30),VC,424,12,5,82.0,51.0,1.0,5.0,,,,,Severe expiratory flow limitation and air trapping
RTMaven,RM-9,PRVC in Asthma (Pmax 35),PRVC,374,25,5,17.0,,0.0,9.2,,,,,Adapts driving pressure breath-by-breath toward target VT
SMV_Vento,SV-0,Normal VCV baseline,VCV,500,15,5,17.2,15.0,0.0,7.5,,,,,Total Mechanical Power 11.03 J/min
SMV_Vento,SV-1,Increase VT 500->700,VCV,700,15,5,21.2,19.0,0.0,10.5,,,,,Power jumps 11.03->17.49 J/min (quadratic elastic)
SMV_Vento,SV-2,Increase RR 15->30,VCV,500,30,5,17.2,15.0,0.1,15.0,,,,,Power doubles linearly 11.03->22.05 J/min
SMV_Vento,SV-3,Increase Flow 60->100,VCV,500,15,5,20.5,15.0,0.0,7.5,,,,,Resistive power rises 1.84->3.06 J/min
SMV_Vento,SV-4,Increase PEEP 5->15,VCV,500,15,15,27.2,25.0,0.0,7.5,,,,,Static power triples 3.68->11.03 J/min
SMV_Vento,SV-5,Mode PCV Pinsp 15,PCV,860,15,5,22.7,22.7,0.0,12.9,,,,,Total power 23.83 J/min PL=17.7
SMV_Vento,SV-6,Mode ASV 100% MV,ASV,221,32,5,11.6,9.4,0.0,7.1,,,,,Otis least-work selects low VT high RR (Power 8.44 J/min)
SMV_Vento,SV-7,ARDS preset (C=25 R=12),VCV,500,15,5,34.2,25.0,0.0,7.5,,,,,Tidal elastic power doubles 3.68->7.35 J/min
SMV_Vento,SV-8,COPD preset (C=70 R=20),VCV,500,15,5,29.3,12.1,3.7,7.5,,,,,Tau=1.40s generates 3.7 Auto-PEEP and 7.35 resistive power
Ben_Fabry,BF-0,PC Spont ETT 7mm Cath 0mm,PC,563,30,5,,,5.5,,,,,,Baseline iPEEP 10.5 mbar at RR 30
Ben_Fabry,BF-1,Insert Bronchoscope OD 5mm,PC,447,30,5,,,8.6,,,,,,Annular obstruction raises iPEEP +3.1 and drops VT -116 mL
Ben_Fabry,BF-2,Decrease C 50->20,PC,382,30,5,,,0.1,,,,,,Lower tau empties better but VT drops sharply
Ben_Fabry,BF-3,Increase Raw 1->20,PC,545,30,5,,,8.7,,,,,,High resistance increases iPEEP to 13.7 mbar
ICU360,IC-0,Healthy 5-lobe baseline,VC-A/C,450,14,5,16.5,9.5,0.0,6.3,7.39,41,192,100,Series C_L=0.17 + C_cw=0.24 -> Crs=99 mL/cmH2O
ICU360,IC-2,Increase RR 14->28,VC-A/C,372,28,5,16.5,9.6,0.8,10.4,7.56,28,206,100,End-exp flow -7 L/min traps ~82 mL
ICU360,IC-4,Increase Flow 60->100,VC-A/C,450,14,5,21.2,9.5,0.0,6.3,7.39,41,192,100,Ppeak +4.7 Pplat unchanged Raw=7.0
ICU360,IC-5,Square->Decelerating Flow,VC-A/C,449,14,5,12.3,9.6,0.0,6.3,7.39,41,191,100,Lower Ppeak (16.5->12.3) longer Ti (0.95->1.66s)
ICU360,IC-8,ARDS-like 5-lobe preset,VC-A/C,419,20,10,25.4,17.9,0.0,8.4,7.41,39,69,93,Heterogeneous collapse 30% shunt P/F=115
ICU360,IC-9,High-R Obstruction COPD,VC-A/C,450,16,5,40.0,10.7,3.0,7.2,7.27,54,155,99,Hits 40 cmH2O high-pressure ceiling; ~236 mL trapped
ICU360,IC-11,Right PTX / Mainstem,VC-A/C,297,14,5,40.0,,0.0,6.8,7.29,51,181,100,3 right lobes excluded -> hits pressure limit & drops VTe
CANVENT,CV-1,Pt #1 COPD Stored Run,VCV,500,20,10,34.0,18.0,14.0,10.0,7.45,44.9,94,96,Auto-PEEP 14 drops CO=3.07 and MAP=52 mmHg (needs fluids/lower RR)
VentSim,VS-0,VC-AC Decel baseline,VC-AC,450,16,5,14.0,13.0,0.0,7.2,7.45,34,237,100,Baseline Cstat 60 Cdyn 48 MAP 88
VentSim,VS-3,Increase PEEP 5->15,VC-AC,450,16,15,24.0,23.0,0.0,8.6,7.52,26,248,100,Paw shifts +10; MAP drops 88->85 mmHg
VentSim,VS-5,Increase Raw 8->30 (Square),VC-AC,384,16,5,27.0,14.0,2.2,6.1,7.43,38,235,100,Ppeak-Pplat gap=13 Cdyn 40->17 while Cstat stays 60
VentSim,VS-6,Decrease Cst 60->25 (Square),VC-AC,450,16,5,27.0,23.0,0.0,7.2,7.44,34,237,100,Ppeak and Pplat rise in parallel (gap=4)
VentSim,VS-7b,PC-AC + Decrease Cst 60->25,PC-AC,372,16,5,20.0,20.0,0.0,5.9,7.50,32,246,100,Fixed Ppeak=20; VTe plummets >50% (773->372 mL)
VentSim,VS-8,PSV with Pmus 8,PSV,897,16,5,17.0,20.0,0.0,14.5,7.53,20,251,100,High VT alarm triggered by combined PS 12 + Pmus 8
TracingsMD,TM-0,Pulse 4.3.2 VC-CMV baseline,VC-CMV,378,16,5,18.0,12.0,0.1,6.0,7.38,43.3,139,99,Circuit compliance delivers 378 of 400 mL set; FRC 1.7 L
TracingsMD,TM-1,Increase VT 400->600 (+13m),VC-CMV,566,16,5,24.0,15.0,0.1,9.0,7.62,23.9,152,100,Severe respiratory alkalosis; Low EtCO2 alarm
TracingsMD,TM-3,Increase PEEP 5->15 (+2m),VC-CMV,377,16,15,27.0,21.0,0.1,6.0,7.52,30.5,142,99,FRC jumps 1.8->2.3 L Cstat 56->68 HR rises 67->75 to defend MAP 95
TracingsMD,TM-5,PC-CMV + C x0.50,PC-CMV,299,16,5,20.0,,0.0,4.5,7.64,22.8,154,100,VTe collapses 667->299 mL triggering Low MV and Low VTe alarms
TracingsMD,TM-6,PC (VT target) + C x0.50,PRVC,416,16,5,20.0,,0.0,6.6,7.54,28.7,141,99,Auto-regulates back to target ~400 mL
TracingsMD,TM-7,VC-CMV Severe Bronchospasm,VC-CMV,376,16,5,32.0,13.0,1.5,6.0,,27.3,123,99,Raw triples 11->33 Ppeak 18->32 Pplat unchanged iPEEP 1.5
OpenVentSim,OVS-1,Cipulli 2026 Case 1 ARDS H1N1,VC,480,24,12,,,0.0,11.5,,48.7,84,,Qs=0.27 VD_Enghoff=0.50 (true 0.47) P/F=129
OpenVentSim,OVS-2,Cipulli 2026 Case 2 Pneumococcal ARDS,VC,380,28,14,,,0.0,10.6,,58.4,66,,Qs=0.42 VD_Enghoff=0.56 overestimates true 0.52 due to shunt
OpenVentSim,OVS-3,Cipulli 2026 Case 3 Severe Asthma,VC,650,8,5,,,14.0,5.2,,57.2,,,Auto-PEEP 14 yields EtCO2 63 > PaCO2 57.2 (negative VD/VT -0.10)
OpenVentSim,OVS-4,Cipulli 2026 Case 4 COVID PEEP 18->10,VC,480,18,10,,18.1,0.0,8.6,,42.8,,,Pplat 30->18.1 Crs 40->59 PaCO2 45.9->42.8 via Fowler dead space drop

```


## 9.9 data/experimentos_aprv_externos.csv (32 líneas)

_Dataset Empírico Completo #2 — 31 Combinaciones APRV Medidas en Vivo (RTMaven, SMV Vento, VentSim)_

```csv
simulator,combo,patient_condition,phigh_cmh2o,plow_cmh2o,thigh_s,tlow_s,psv_cmh2o,fio2_pct,rr_rel_min,ppeak_cmh2o,pplat_cmh2o,pmean_cmh2o,auto_peep_or_peeptot,vrel_or_vte_ml,ve_lmin,pef_pct,pl_max_cmh2o,pendelluft_pct,mp_jmin,paco2_mmhg,ph,spo2_pct,map_mmhg,notes
RTMaven,A_Baseline,Normal passive C50 R10,25,0,4.5,0.50,0,40,12.0,25.5,,23.0,4.0,623,7.5,46,18.0,0,,,,,0,PEEPtot 4; End flow 44-48% PEF
RTMaven,B_High_Phigh,Normal passive C50 R10,32,0,4.5,0.50,0,40,12.0,33.0,,29.3,4.0,730,6.2,40,25.1,0,,,,,0,Higher Pmean and Vrel; PLmax 25.1
RTMaven,C_Short_Tlow,Normal passive C50 R10,25,0,4.5,0.30,0,40,12.5,25.0,,23.8,5.0,429,7.1,64,17.2,0,,,,,0,TCAV target zone 64% PEF; smaller Vrel
RTMaven,D_Long_Tlow,Normal passive C50 R10,25,0,4.5,1.10,0,40,10.7,26.0,,20.6,1.0,964,9.6,19,20.5,0,,,,,0,Loss of Auto-PEEP; 19% PEF; huge Vrel 964 mL
RTMaven,E1_High_Plow,Normal passive C50 R10,25,6,4.5,0.50,0,40,12.0,25.0,,23.4,9.0,472,9.2,48,16.8,0,,,,,0,Lower delta-P reduces PEF 107->81 and Vrel
RTMaven,E2_Short_Thigh,Normal passive C50 R10,25,0,3.0,0.50,0,40,17.1,26.0,,22.1,4.0,599,5.5,45,16.0,0,,,,,0,Higher release rate 17.1/min
RTMaven,F1_ARDS_Effort,ARDS Mod C25 R12 + Pmus 15 RR20,25,0,4.5,0.50,0,40,12.0,26.0,,23.2,2.0,425,8.2,49,33.4,2,,,,,0,Hidden PLmax 33.4 (P-SILI); MV spont 37-44%; Pendelluft 2% VT
RTMaven,F2_COPD_Effort,COPD C60 R22 EFL + Pmus 15 RR20,25,0,4.5,0.50,0,40,12.0,26.5,,23.3,4.0,200,6.0,84,29.5,6,,,,,0,Severe air trapping 79-89% PEF; Pendelluft 6% VT; Vrel collapsed to 200 mL
SMV_Vento,A_Baseline,Normal C50 R5 Pmus 8,25,5,4.0,1.00,8,,12.0,34.8,32.6,,0.5,820,,,27.6,,31.35,,,,,Baseline APRV; Spont MV buggy 57.6 L/min
SMV_Vento,B_High_Phigh,Normal C50 R5 Pmus 8,32,5,4.0,1.00,8,,12.0,41.8,39.6,,0.7,1107,,,34.6,,44.95,,,,,Mechanical Power surges +43%
SMV_Vento,C_Short_Tlow,Normal C50 R5 Pmus 8,25,5,4.0,0.30,8,,14.0,34.8,32.6,,9.0,820,,,27.6,,36.45,,,,,Auto-PEEP surges to 9.0 but Vrel stays 820 (bug)
SMV_Vento,D_Long_Tlow,Normal C50 R5 Pmus 8,25,5,4.0,1.20,8,,12.0,34.8,32.6,,0.2,820,,,27.6,,30.14,,,,,Auto-PEEP drops to 0.2 but Vrel stays 820 (bug)
SMV_Vento,E1a_Zero_Plow,Normal C50 R5 Pmus 8,25,0,4.0,1.00,8,,12.0,39.8,37.6,,0.6,1025,,,32.6,,42.37,,,,,Paradoxical Paw rise 34.8->39.8 when Plow drops 5->0 (bug)
SMV_Vento,E1b_High_Plow,Normal C50 R5 Pmus 8,25,8,4.0,1.00,8,,12.0,31.8,29.6,,0.5,697,,,24.6,,25.44,,,,,Smaller release volume and lower power
SMV_Vento,E2a_Short_Thigh,Normal C50 R5 Pmus 8,25,5,2.5,1.00,8,,17.0,34.8,32.6,,0.5,820,,,27.6,,44.78,,,,,Higher release frequency raises MP to 44.78 J/min
SMV_Vento,E2b_Long_Thigh,Normal C50 R5 Pmus 8,25,5,6.0,1.00,8,,9.0,34.8,32.6,,0.5,820,,,27.6,,22.39,,,,,Lower release frequency lowers MP to 22.39 J/min
SMV_Vento,E3_PSV_Zero,Normal C50 R5 Pmus 8,25,5,4.0,1.00,0,,12.0,32.4,30.2,,0.5,820,,,25.2,,26.58,,,,,PSV=0 reduces Vt 1120->1000 and MP 31.35->26.58
SMV_Vento,F1a_ARDS,ARDS C25 R12 Pmus 8,25,5,4.0,1.00,8,,12.0,41.8,32.6,,1.3,410,,,27.6,,17.98,,,,,Low compliance halves release volume to 410 mL
SMV_Vento,F1b_ARDS_HighEffort,ARDS C25 R12 Pmus 15,25,5,4.0,1.00,8,,12.0,43.9,37.1,,1.4,410,,,32.1,,19.48,,,,,Strong Pmus raises PL 27.6->32.1
SMV_Vento,F2_COPD_HighEffort,COPD C70 R20 Pmus 15,25,5,4.0,1.00,8,,12.0,51.9,37.1,,23.0,1148,,,32.1,,55.28,,,,,Massive Auto-PEEP 23.0 and MP 55.28; Spont MV buggy 151.2 L/min
VentEducation,T1_Baseline,Normal post-op C60 R8 passive,28,5,4.5,0.60,0,40,12.0,28.0,21.0,25.0,0.0,987,11.6,,,,,21,7.55,100,79,High VT alarm (15 mL/kg); respiratory alkalosis
VentEducation,T1b_RateCheck,Normal post-op Rate=6 test,28,5,4.5,0.60,0,40,12.0,28.0,21.0,25.0,0.0,987,11.6,,,,,21,7.55,100,79,Rate knob is inert in APRV
VentEducation,T2_High_Phigh,Normal post-op C60 R8 passive,35,5,4.5,0.60,0,40,12.0,35.0,26.0,31.0,0.0,1288,15.1,,,,,18,7.57,100,75,High Pmean 31 drops MAP 79->75; High VT and High MV alarms
VentEducation,T5_Zero_Plow,Normal post-op C60 R8 passive,28,0,4.5,0.60,0,40,12.0,28.0,20.0,25.0,0.0,1202,14.1,,,,,18,7.58,100,79,Plow=0 increases VTe 987->1202 and drops PaCO2 21->18
VentEducation,T3A_Short_Tlow,Normal post-op C60 R8 passive,28,5,4.5,0.35,0,40,13.0,28.0,17.0,26.0,0.0,717,9.5,,,,,25,7.53,100,78,Short Tlow lowers VTe 987->717 and raises PaCO2 21->25 (iPEEP stays 0.0)
VentEducation,T3B_Long_Tlow,Normal post-op C60 R8 passive,28,5,4.5,1.10,0,40,11.0,28.0,26.0,23.0,0.0,1243,14.1,,,,,18,7.57,100,80,Long Tlow lowers Pmean 25->23 and increases VTe to 1243 mL
VentEducation,T4A_Short_Thigh,Normal post-op C60 R8 passive,28,5,3.0,0.60,0,40,14.0,28.0,21.0,24.0,0.0,986,14.0,,,,,20,7.54,100,80,More releases/min raises MVe 11.6->14.0
VentEducation,T4B_Long_Thigh,Normal post-op C60 R8 passive,28,5,6.0,0.60,0,40,9.0,28.0,21.0,26.0,0.0,987,9.0,,,,,27,7.50,100,79,Fewer releases/min drops MVe to 9.0 and raises PaCO2 21->27
VentEducation,T6A_ARDS_Passive,ARDS C28 R10 Qs32 Vd40 passive,28,5,4.5,0.60,0,80,12.0,28.0,25.0,25.0,0.1,570,6.7,,,,,47,7.34,100,70,Stiff lung lowers VTe to 570 mL; PaO2 346; MAP 70
VentEducation,T6B_ARDS_Spont,ARDS C28 R10 + Spont RR18 Pmus8,28,5,4.5,0.60,0,80,12.0,28.0,26.0,25.0,0.1,588,6.9,,,,,46,7.36,100,70,Bug: Spont volume inflates VTi 571->877 causing false 33% Leak (290 mL)
VentEducation,T7_COPD_Severe,COPD C75 R22 Vd45 Trap75 Spont22,28,5,4.5,0.60,0,40,12.0,28.0,29.0,25.0,21.3,209,2.5,,,,,110,6.90,99,66,Catastrophic Auto-PEEP 21.3; VTe 209 mL; PaCO2 110; pH 6.90; MAP 66

```


## 9.10 scripts/compile_master_book.py (872 líneas)

_Script Compilador Regenerable de este Libro Maestro (HTML/PDF + Markdown puro)_

````python
#!/usr/bin/env python3
"""
Compilador del Libro Maestro Íntegro — Ventilación Mecánica Lab
Genera sin recortes:
  1. libro/index.html                                  (Libro Web Interactivo + Imprimible PDF, GitHub Pages)
  2. docs/LIBRO_MAESTRO_VENTILACION_MECANICA.md        (Libro Maestro en Markdown puro para Obsidian/Notion/IA)
  3. Copias autocontenidas (con imágenes base64) en directorio de artefactos si se pasa --artifact-dir.

Uso:
  python3 scripts/compile_master_book.py
"""
import os
import re
import sys
import csv
import base64
import subprocess
import html as html_mod
from datetime import datetime

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
LIBRO_DIR = os.path.join(REPO, "libro")
LIBRO_IMG = os.path.join(LIBRO_DIR, "img")
DOCS_OUT = os.path.join(REPO, "docs", "LIBRO_MAESTRO_VENTILACION_MECANICA.md")
HTML_OUT = os.path.join(LIBRO_DIR, "index.html")

os.makedirs(LIBRO_IMG, exist_ok=True)

# ---------------------------------------------------------------------
# 1. CLEAN LATEX -> READABLE UNICODE (ONLY IN PROSE, NEVER IN CODE!)
# ---------------------------------------------------------------------
SUB_MAP = str.maketrans("0123456789+-=()", "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎")
SUP_MAP = str.maketrans("0123456789+-=()", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾")

def clean_latex_expr(expr):
    s = expr.strip()
    s = re.sub(r'\\text\{([^}]*)\}', r'\1', s)
    s = re.sub(r'\\mathrm\{([^}]*)\}', r'\1', s)
    s = re.sub(r'\\mathbf\{([^}]*)\}', r'\1', s)
    s = re.sub(r'\\dot\{V\}', 'V̇', s)
    s = re.sub(r'\\dot\{Q\}', 'Q̇', s)
    s = re.sub(r'\\frac\{([^}]*)\}\{([^}]*)\}', r'(\1) / (\2)', s)
    repl = [
        (r'\\Delta', 'Δ'), (r'\\tau', 'τ'), (r'\\alpha', 'α'), (r'\\beta', 'β'),
        (r'\\gamma', 'γ'), (r'\\eta', 'η'), (r'\\mu', 'μ'), (r'\\pi', 'π'),
        (r'\\sigma', 'σ'), (r'\\times', '×'), (r'\\cdot', '·'), (r'\\pm', '±'),
        (r'\\approx', '≈'), (r'\\le', '≤'), (r'\\ge', '≥'), (r'\\neq', '≠'),
        (r'\\propto', '∝'), (r'\\to', '→'), (r'\\rightarrow', '→'), (r'\\leftarrow', '←'),
        (r'\\leftrightarrow', '↔'), (r'\\uparrow', '↑'), (r'\\downarrow', '↓'),
        (r'\\infty', '∞'), (r'\\left', ''), (r'\\right', ''), (r'\\,', ' '), (r'\\;', ' '),
        (r'\\%', '%'), (r'\\_', '_')
    ]
    for k, v in repl:
        s = re.sub(k + r'(?![a-zA-Z])', v, s)
    s = re.sub(r'_\{([0-9]+)\}', lambda m: m.group(1).translate(SUB_MAP), s)
    s = re.sub(r'_([0-9])', lambda m: m.group(1).translate(SUB_MAP), s)
    s = re.sub(r'\^\{([0-9+-]+)\}', lambda m: m.group(1).translate(SUP_MAP), s)
    s = re.sub(r'_\{([^}]+)\}', r'_\1', s)
    s = re.sub(r'\^\{([^}]+)\}', r'^(\1)', s)
    return s.replace('{', '').replace('}', '')

def clean_math(text):
    text = re.sub(r'\$\$([\s\S]*?)\$\$', lambda m: clean_latex_expr(m.group(1)), text)
    text = re.sub(r'\$([^$\n]+?)\$', lambda m: clean_latex_expr(m.group(1)), text)
    return text

def read_file(rel):
    with open(os.path.join(REPO, rel), encoding="utf-8") as f:
        return f.read()

def read_doc_body(rel):
    txt = read_file(rel)
    return re.sub(r'^#\s+[^\n]+\n+', '', txt, count=1).strip()

def get_git_history():
    try:
        out = subprocess.check_output(
            ["git", "log", "--reverse", "--pretty=format:%h|%ad|%s", "--date=short"],
            cwd=REPO, text=True
        )
        rows = []
        for line in out.strip().splitlines():
            parts = line.split("|", 2)
            if len(parts) == 3:
                rows.append(parts)
        return rows
    except Exception:
        return []

# ---------------------------------------------------------------------
# 2. SOURCE CODE FILES INCLUDED IN FULL (ZERO CUTS!)
# ---------------------------------------------------------------------
CODE_MODULES = [
    ("assets/vm-design-system.css", "css",
     "Sistema de Diseño Compartido — 5 Estilos Visuales del Estudio Total (Lino & Jade, Pergamino, Noche Cálida, Grafito Cómic, Grafito Boceto)"),
    ("assets/vm-controls-engine.js", "javascript",
     "Motor Compartido de Controles Interactivos (6 arquitecturas: Barra Táctil, Dial Braun, Botonera, Arco 180°, Píldoras, Mix Grafito + Acuarela Botánica)"),
    ("pb980/index.html", "html",
     "Simulador 1 · PB-980 / Hamilton Beca (Reclutamiento PEEP automático, umbral sobredistensión PEEP 18, paradoja FR→CO₂, capnografía, tendencias SpO₂/CO₂)"),
    ("aprv-basico/index.html", "html",
     "Simulador 2 · APRV Paso a Paso en 5 Pasos (Sano → SDRA → APRV + 4 Pilares, Liberación, Calculadora 4 Perillas, Corte 75% + Malla de Mead, Peligros)"),
    ("aprv/index.html", "html",
     "Simulador 3 · APRV / TCAV™ UCI Avanzado (PIA/Ptp Pac A vs B, DO₂, POCUS de VD, SDRA focal no reclutable, Pendelluft oculto, Drop & Stretch)"),
    ("index.html", "html",
     "Simulador 4 · Simulador General Multi-Modo v2.0 (VCV, PCV, PRVC, PSV, CPAP, APRV, Davenport, Poder Mecánico 5 comp., Cisatracurio, 8 alarmas)"),
    ("data/simuladores_catalogo.json", "json",
     "Catálogo Estructurado JSON de los 8 Ecosistemas / 9 Simuladores Externos Auditados"),
    ("data/experimentos_respuestas.csv", "csv",
     "Dataset Empírico Completo #1 — 51 Corridas Entrada → Salida en Simuladores Externos"),
    ("data/experimentos_aprv_externos.csv", "csv",
     "Dataset Empírico Completo #2 — 31 Combinaciones APRV Medidas en Vivo (RTMaven, SMV Vento, VentSim)"),
    ("scripts/compile_master_book.py", "python",
     "Script Compilador Regenerable de este Libro Maestro (HTML/PDF + Markdown puro)")
]

code_entries = []
total_code_lines = 0
for rel, lang, desc in CODE_MODULES:
    full = os.path.join(REPO, rel)
    if not os.path.exists(full):
        continue
    src = open(full, encoding="utf-8").read()
    lcnt = len(src.splitlines())
    total_code_lines += lcnt
    code_entries.append((rel, lang, desc, src, lcnt))

GALLERY = [
    ("fig1_lino_acuarela.jpg",
     "Figura 1 · Inspiración cálida orgánica (semilla de 'Lino & Jade', 'Pergamino & Jade' y pulmones Acuarela Botánica)."),
    ("fig2_grafito_tinta.jpg",
     "Figura 2 · Inspiración tinta y grafito expresivo (semilla de 'Grafito & Tinta Cómic', 'Grafito Boceto' y control Mix Grafito)."),
    ("fig3_editorial_contraste.jpg",
     "Figura 3 · Referencia editorial de jerarquía y contraste tipográfico (Fraunces + Barlow + IBM Plex Mono)."),
    ("fig4_torax_anatomia.jpg",
     "Figura 4 · Estudio anatómico del núcleo torácico (pulmón, árbol bronquial, corazón y diafragma).")
]

git_rows = get_git_history()

# ---------------------------------------------------------------------
# 3. ASSEMBLE FULL BOOK STRUCTURE
# ---------------------------------------------------------------------
BLOCKS = []

# PARTE I
BLOCKS.append(('part', 'parte-1', 'PARTE I', 'Ingreso a GitHub, Arquitectura y Fichas de Evolución del Proyecto',
               'Puerta de entrada desde cero para operar el repositorio en cualquier PC o celular, mapa de arquitectura y registro cronológico completo de todas las versiones construidas (v1.0 → actual).'))

BLOCKS.append(('chapter', 'cap-1-1', '1.1 Guía paso a paso para ingresar y trabajar en GitHub y GitHub Pages'))
BLOCKS.append(('md', """
GitHub es tu repositorio maestro en la nube con historial infinito de versiones y publicación web gratuita (**GitHub Pages**). Todo vive en tu cuenta **`frverao-max`**.

### Cómo entrar desde cualquier PC o celular
1. Ingresa a **https://github.com** e inicia sesión con tu cuenta **`frverao-max`**.
2. Abre tu repositorio maestro: **https://github.com/frverao-max/ventilacion-mecanica-lab**
3. **Leer apuntes online:** entra a `docs/` y haz clic en cualquier archivo `.md`.
4. **Descargar Word (`.docx`) o Excel (`.csv`):** entra a `word/` o `data/`, haz clic en el archivo y pulsa **Download raw file**.
5. **Editar en la nube sin instalar nada:** estando en el repositorio en GitHub, presiona la tecla **`.` (punto)** para abrir el editor completo `github.dev`.
6. **Recompilar este Libro Maestro tras futuros cambios:** ejecuta `python3 scripts/compile_master_book.py`.

### Mapa de URLs públicas activas en GitHub Pages
| Módulo | Carpeta / Archivo | URL Pública HTTPS | Público |
| --- | --- | --- | --- |
| **Simulador 1 · Beca** | `pb980/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/pb980/` | Clases de beca (PB-980 / Hamilton, PEEP auto-reclutamiento) |
| **Simulador 2 · APRV 5 Pasos** | `aprv-basico/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-basico/` | Aprendizaje guiado desde Pulmón Sano → SDRA → APRV |
| **Simulador 3 · APRV UCI Pro** | `aprv/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/aprv/` | Entrenamiento UCI (PIA/Ptp, POCUS VD, DO₂, Drop & Stretch) |
| **Simulador 4 · General 6 Modos** | `index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/` | Laboratorio integral (VCV, PCV, PRVC, PSV, CPAP, APRV) |
| **Libro Maestro Interactivo** | `libro/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/libro/` | Este Libro completo con barra lateral, buscador y código |
| **Estudio Visual (Interno)** | `estilo/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/estilo/` | Uso privado para explorar paletas y controles |
"""))

BLOCKS.append(('chapter', 'cap-1-2', '1.2 Fichas de Evolución Completa del Proyecto (Historial de Commits v1.0 → Actual)'))
git_md_lines = [
    f"Registro completo y transparente de los **{len(git_rows)} hitos (commits)** que construyeron el ecosistema desde la ingeniería inversa inicial hasta el sistema de diseño propio y este Libro Maestro:\n",
    "| # | Commit | Fecha | Hito / Cambio Realizado |",
    "| --- | --- | --- | --- |"
]
for idx_g, (hsh, dt, msg) in enumerate(git_rows, 1):
    git_md_lines.append(f"| {idx_g} | `{hsh}` | {dt} | {msg.replace('|', '/')} |")
BLOCKS.append(('md', "\n".join(git_md_lines)))

BLOCKS.append(('chapter', 'cap-1-3', '1.3 Auditoría de Duplicidades, Confiabilidad Científica y Aprendizajes'))
BLOCKS.append(('md', """
### Auditoría honesta de duplicidades detectadas
- **Duplicidad real a limpiar en Fase 2:** `simulator/index.html` es copia espejo de `index.html` (difieren en 2 líneas `./assets/` vs `../assets/`). Recomendación: reemplazar `simulator/index.html` por una redirección de 10 líneas hacia `../`.
- **Alias sano:** `aprv-paso-a-paso/index.html` (358 bytes) redirige limpiamente a `aprv-basico/`.
- **Herramienta absorbida:** `tipografia/index.html` quedó integrada dentro de las 45 fuentes de `estilo/index.html`.
- **Diferenciación real de los 4 simuladores:** cada uno atiende un nivel pedagógico distinto (`pb980/` Beca, `aprv-basico/` Cero→TCAV, `aprv/` UCI Pro, `index.html` 6 Modos).

### Confiabilidad científica y técnica (verificada en Node.js: 0 errores, 299 tooltips OK)
- **Nivel A · Ecuaciones exactas de fisiología:** gas alveolar ($P_AO_2$), ventilación alveolar ($PaCO_2$), Henderson-Hasselbalch por bisección, curva Hb-O₂ con efecto Bohr + shunt (`CcO2/CaO2`), ecuación de movimiento, $\\tau = R \\cdot C$, decaimiento $e^{-t/\\tau}$, $P_{\\text{media}}$ APRV y $P_{tp} = P_{\\text{alv}} - P_{\\text{pl}}$.
- **Nivel B · Modelos fenomenológicos calibrados:** umbral de sobredistensión en `pb980/` (`PEEP 18`) y acoplamiento `PIA → Ppl / Pendelluft / POCUS VD` en `aprv/`. Fieles en lógica fisiológica; no sustituyen un modelo multifísico 3D/CFD ni un dispositivo médico.
- **Nivel C · Esquemas didácticos visuales:** Pasos 1, 2 y 5 de `aprv-basico/` (estilizados para comprensión en 5 segundos; Pasos 3 y 4 son fórmulas exactas).
"""))

# PARTE II
BLOCKS.append(('part', 'parte-2', 'PARTE II', 'Ingeniería Inversa de los 8 Ecosistemas / 9 Simuladores Externos',
               'Todo el aprendizaje completo extraído de cada una de las páginas y simuladores que nos entregaste para analizar — sin recortes — más la tabla empírica de 51 corridas entrada → salida.'))

EXT_DOCS = [
    ('cap-2-1', '2.1 Matriz Comparativa Global de los 8 Ecosistemas (9 Simuladores)', 'docs/00_matriz_comparativa_global.md'),
    ('cap-2-2', '2.2 xLung Live & Classic (xlung.net)', 'docs/01_xlung.md'),
    ('cap-2-3', '2.3 RTMaven Mechanical Ventilator Simulator (sim.rtmaven.com)', 'docs/02_rtmaven.md'),
    ('cap-2-4', '2.4 Society of Mechanical Ventilation — SMV Vento y Ben Fabry', 'docs/03_society_mv.md'),
    ('cap-2-5', '2.5 ICU 360 Ventilator OS (icu360.in)', 'docs/04_icu360_ventilator_os.md'),
    ('cap-2-6', '2.6 Vanderbilt CANVENT / SAVE-ME (math.vanderbilt.edu)', 'docs/05_canvent_vanderbilt.md'),
    ('cap-2-7', '2.7 VentEducation / VentSim (venteducation.com)', 'docs/06_venteducation.md'),
    ('cap-2-8', '2.8 TracingsMD — Motor Pulse (tracingsmd.com)', 'docs/07_tracingsmd.md'),
    ('cap-2-9', '2.9 Open Vent Sim v3.12 MIT (github.com/fedebarra/open-vent-sim)', 'docs/09_open_vent_sim.md'),
]
for cid, ctitle, docrel in EXT_DOCS:
    BLOCKS.append(('chapter', cid, ctitle))
    BLOCKS.append(('md', read_doc_body(docrel)))

BLOCKS.append(('chapter', 'cap-2-10', '2.10 Dataset Empírico Completo: 51 Corridas Entrada → Salida'))
BLOCKS.append(('csv', 'Tabla Completa de 51 Experimentos Empíricos (data/experimentos_respuestas.csv)', 'data/experimentos_respuestas.csv'))

# PARTE III
BLOCKS.append(('part', 'parte-3', 'PARTE III', 'Todas las Combinaciones de Variables y Respuestas (Causa → Efecto)',
               'Compendio completo de los 15 modos ventilatorios, matrices combinatorias de cambios de parámetros y su impacto multiorgánico, las 9 asincronías y las ecuaciones maestras.'))
BLOCKS.append(('chapter', 'cap-3-1', '3.1 Matriz Maestra de Combinaciones, Modos, Asincronías y Ecuaciones'))
BLOCKS.append(('md', read_doc_body('docs/08_matriz_combinaciones_fisiologia.md')))

# PARTE IV
BLOCKS.append(('part', 'parte-4', 'PARTE IV', 'Fisiología y Fisiopatología del Sistema Respiratorio',
               'Tratado íntegro del recorrido del aire desde la vía aérea superior al alvéolo y la mitocondria, leyes físicas y cambios fisiopatológicos en EPOC, Asma, Fibrosis, SDRA y combinaciones estructurales.'))
BLOCKS.append(('chapter', 'cap-4-1', '4.1 Fisiología y Física Respiratoria Completa'))
BLOCKS.append(('md', read_doc_body('docs/10_fisiologia_fisica_respiratoria.md')))
BLOCKS.append(('chapter', 'cap-4-2', '4.2 Fisiopatología de Entidades Clínicas y Combinaciones Estructurales'))
BLOCKS.append(('md', read_doc_body('docs/11_fisiopatologia_entidades_y_combinaciones.md')))

# PARTE V
BLOCKS.append(('part', 'parte-5', 'PARTE V', 'Modo APRV y Estrategia TCAV™ en Profundidad',
               'Revisión sistemática íntegra del modo APRV (1987–2026), por qué se enseña partiendo desde Pulmón Sano → SDRA → APRV, origen Stock & Downs → Habashi TCAV™, riesgos reales, auditoría experimental en vivo de 5 simuladores externos y 31 corridas CSV.'))
BLOCKS.append(('chapter', 'cap-5-1', '5.1 Revisión Sistemática y Crítica del Modo APRV (1987–2026)'))
BLOCKS.append(('md', read_doc_body('docs/12_revision_sistematica_aprv.md')))
BLOCKS.append(('chapter', 'cap-5-2', '5.2 Auditoría Experimental en Vivo de 5 Simuladores Externos de APRV'))
BLOCKS.append(('md', read_doc_body('docs/14_auditoria_simuladores_aprv.md')))
BLOCKS.append(('chapter', 'cap-5-3', '5.3 Dataset Completo: 31 Corridas Empíricas de APRV en Vivo'))
BLOCKS.append(('csv', 'Tabla Completa de 31 Corridas APRV (data/experimentos_aprv_externos.csv)', 'data/experimentos_aprv_externos.csv'))

# PARTE VI: HOJA DE RUTA FASE 2 & INTEGRACIÓN WEB
BLOCKS.append(('part', 'parte-6', 'PARTE VI', 'Hoja de Ruta Fase 2 e Integración en Tu Futura Página Web',
               'Plan accionable para llevar el ecosistema al siguiente nivel (limpieza de duplicados, farmacología UCI paralela, aviso docente) y códigos listos para pegar o incrustar los 4 simuladores en tu futura web.'))

BLOCKS.append(('chapter', 'cap-6-1', '6.1 Hoja de Ruta Fase 2 (Mejoras Priorizadas)'))
BLOCKS.append(('md', """
| Prioridad | Hito de Fase 2 | Impacto Directo |
| --- | --- | --- |
| **P1 (5 min)** | Convertir `simulator/index.html` en redirección limpia hacia `../` y actualizar `README.md`. | Elimina 100% la duplicidad de código espejo y alinea la portada del repo. |
| **P2 (10 min)** | Agregar pie de página discreto con aviso educativo (*"Uso exclusivamente docente, no cálculo clínico real"*) en los 4 simuladores. | Resguardo ético y docente antes de compartir con becados o incrustar en tu web. |
| **P3 (Fase 2)** | Implementar módulo de **Farmacología UCI paralela** (Noradrenalina/Vasopresina, Opioides/Fentanilo, Sedantes, BNM) en `pb980/` y `aprv/`. | Permite enseñar cómo los fármacos alteran `MAP`, *drive* respiratorio (`Pmus`/`P-SILI`) y retorno venoso. |
| **P4 (Fase 2)** | Extraer visor de Gasometría (`vm-abg.js`) y popovers (`vm-popovers.js`) a `assets/`. | Unifica mantenimiento si el proyecto supera los 4 simuladores. |
| **P5 (Web)** | Conectar las 4 URLs canónicas (tarjetas o `<iframe>`) en tu nueva página web o subdominio `sim.tudominio.cl`. | Pone el laboratorio completo en producción bajo tu marca docente. |
"""))

BLOCKS.append(('chapter', 'cap-6-2', '6.2 Códigos Listos para Pegar en Tu Futura Página Web (Tarjetas + Iframe)'))
BLOCKS.append(('snippet', 'HTML listo para pegar: Portada de 4 Tarjetas + Simulador Incrustado (<iframe>)', 'html',
"""<!-- OPCIÓN 1: GRILLA DE 4 TARJETAS (COPIAR Y PEGAR EN TU WEB) -->
<section style="max-width:1040px;margin:2rem auto;font-family:sans-serif;color:#111418;">
  <h2 style="margin-bottom:0.4rem;color:#2C7A5B;">Simuladores Interactivos de Ventilación Mecánica</h2>
  <p style="margin-top:0;color:#4B5563;">Ruta docente progresiva · Funciona en PC y celular.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;">
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/pb980/" target="_blank" rel="noopener"
       style="padding:16px;border:2px solid #2C7A5B;border-radius:16px;background:#FBF8F3;text-decoration:none;color:inherit;">
      <strong style="color:#2C7A5B;">1 · Beca PB-980 / Hamilton</strong>
      <p style="font-size:13px;color:#4B5563;">Reclutamiento PEEP automático, sobredistensión y paradoja FR→CO₂.</p>
    </a>
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-basico/" target="_blank" rel="noopener"
       style="padding:16px;border:2px solid #2C7A5B;border-radius:16px;background:#FBF8F3;text-decoration:none;color:inherit;">
      <strong style="color:#2C7A5B;">2 · APRV Paso a Paso (5 Pasos)</strong>
      <p style="font-size:13px;color:#4B5563;">Pulmón Sano → SDRA → APRV, origen, 4 perillas, corte 75% y peligros.</p>
    </a>
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/aprv/" target="_blank" rel="noopener"
       style="padding:16px;border:2px solid #C78B28;border-radius:16px;background:#FBF8F3;text-decoration:none;color:inherit;">
      <strong style="color:#A66F17;">3 · APRV / TCAV™ Avanzado</strong>
      <p style="font-size:13px;color:#4B5563;">PIA/Ptp, POCUS VD, DO₂, SDRA focal y Drop &amp; Stretch.</p>
    </a>
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/" target="_blank" rel="noopener"
       style="padding:16px;border:2px solid #C78B28;border-radius:16px;background:#FBF8F3;text-decoration:none;color:inherit;">
      <strong style="color:#A66F17;">4 · Laboratorio 6 Modos</strong>
      <p style="font-size:13px;color:#4B5563;">VCV, PCV, PRVC, PSV, CPAP, APRV, Davenport y Poder Mecánico.</p>
    </a>
  </div>
  <p style="font-size:12px;color:#6B7280;margin-top:12px;">
    Aviso docente: Herramientas exclusivamente educativas de fisiología; no sustituyen juicio clínico ni se usan en pacientes reales.
  </p>
</section>

<!-- OPCIÓN 2: INCRUSTAR UN SIMULADOR EN VIVO CON IFRAME -->
<div style="border:2px solid #D5CAB8;border-radius:18px;overflow:hidden;background:#F3EDE4;">
  <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 14px;background:#FBF8F3;border-bottom:1px solid #D5CAB8;font-family:sans-serif;font-size:13px;">
    <strong>APRV Paso a Paso · Simulador Interactivo</strong>
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-basico/" target="_blank" rel="noopener" style="color:#2C7A5B;font-weight:700;text-decoration:none;">Abrir pantalla completa ↗</a>
  </div>
  <iframe src="https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-basico/"
          title="APRV Paso a Paso" style="width:100%;height:86vh;border:0;display:block;" loading="lazy"></iframe>
</div>"""))

# PARTE VII: ESTÉTICA AL FINAL DE LA TEORÍA
BLOCKS.append(('part', 'parte-7', 'PARTE VII', 'Estética, Dirección de Arte, Identidad Visual y Galería',
               'El proceso de diseño que nos sacó de la estética oscura estándar para consolidar 5 estilos propios, 6 arquitecturas de controles interactivos y pulmones en Acuarela Botánica + Malla de Mead.'))

BLOCKS.append(('chapter', 'cap-7-1', '7.1 Identidad Visual Consolidada (5 Estilos + 6 Controles)'))
BLOCKS.append(('md', """
### Los 5 Estilos del Estudio Total (`assets/vm-design-system.css`)
1. **★ Lino & Jade (Defecto):** Fondo `#F3EDE4`, Tarjeta `#FBF8F3`, Jade `#2C7A5B`, Ocre `#C78B28`, Terracota `#CF5637`, Flat Bold `2.2px`, tipografía `Fraunces` + `Barlow` + `IBM Plex Mono`, tinta `#111418`, Pill-Card (`26px`/`16px`/`999px`).
2. **Pergamino & Jade:** Fondo cálido `#F6EFE0` + textura *Grain*, títulos `Outfit`, formas orgánicas `18px`.
3. **Noche Cálida & Menta:** Nocturno cálido `#171612` con acento menta `#48B88C`.
4. **Grafito & Tinta (Cómic SoR4):** Acero grafito `#28303B` / `#43505E` con amarillo `#F6C84C`, cian `#54E3E0`, coral `#EF685A`, `Barlow Condensed Italic` y sombras sólidas `4px 4px 0 #0D1014`.
5. **Grafito Boceto (Claro):** Papel boceto `#ECE5D6` con tinta `#1C1E22` de alto contraste.

### Las 6 Arquitecturas de Controles (`assets/vm-controls-engine.js`)
**Barra Táctil Directa** *(defecto)* · **Dial Braun** · **Botonera Rápida** · **Arco 180° Cockpit** · **Píldoras 1-Toque** · **Mix Grafito (Cómic)**.
"""))

BLOCKS.append(('chapter', 'cap-7-2', '7.2 Galería Visual de Referencias de Arte (Imágenes Reales)'))
for fname, cap in GALLERY:
    if os.path.exists(os.path.join(LIBRO_IMG, fname)):
        BLOCKS.append(('image', fname, cap))

# PARTE VIII: GLOSARIO COMPLETO
BLOCKS.append(('part', 'parte-8', 'PARTE VIII', 'Glosario Completo de Siglas en Ventilación Mecánica y APRV',
               'Diccionario íntegro de todas las siglas mecánicas, gasométricas, hemodinámicas y de APRV/TCAV™.'))
BLOCKS.append(('chapter', 'cap-8-1', '8.1 Glosario Exhaustivo de Siglas y Términos'))
BLOCKS.append(('md', read_doc_body('docs/13_glosario_siglas.md')))

# PARTE IX: APÉNDICE DE CÓDIGO FUENTE COMPLETO SIN RECORTES
BLOCKS.append(('part', 'parte-9', 'PARTE IX · CÓDIGO FUENTE ÍNTEGRO', f'Los {len(code_entries)} Archivos Completos del Ecosistema ({total_code_lines:,} Líneas Sin Recortes)',
               'Todo el código fuente real de los 4 simuladores clínicos, el motor de diseño, el motor de controles, los datasets y el script compilador — 100% íntegro, sin recortes, con botón "Copiar archivo" individual y botón global "Ocultar código" en la barra lateral para lectura o impresión PDF.'))

for idx_c, (rel, lang, desc, src, lcnt) in enumerate(code_entries, 1):
    BLOCKS.append(('fullcode', f'code-{idx_c}', f'9.{idx_c} {rel} ({lcnt:,} líneas)', rel, lang, desc, src, lcnt))

# ---------------------------------------------------------------------
# 4. MARKDOWN PARSER FOR HTML RENDERING
# ---------------------------------------------------------------------
def parse_md_blocks(md_text):
    lines = md_text.splitlines()
    out, i, n = [], 0, len(lines)
    while i < n:
        ln = lines[i]
        stripped = ln.strip()
        if not stripped or stripped in ('---', '***'):
            i += 1; continue
        if stripped.startswith('```'):
            lang = stripped[3:].strip() or 'text'
            cl = []; i += 1
            while i < n and not lines[i].strip().startswith('```'):
                cl.append(lines[i]); i += 1
            i += 1
            out.append(('code', lang, "\n".join(cl))); continue
        hm = re.match(r'^(#{1,4})\s+(.*)$', stripped)
        if hm:
            out.append(('heading', len(hm.group(1)), clean_math(hm.group(2).strip())))
            i += 1; continue
        if '|' in stripped and i + 1 < n and re.match(r'^\|?[\s:\-|\+]+\|?$', lines[i+1].strip()):
            def split_r(r):
                r = r.strip()
                if r.startswith('|'): r = r[1:]
                if r.endswith('|'): r = r[:-1]
                return [clean_math(c.strip()) for c in r.split('|')]
            hdr = split_r(stripped); i += 2; rows = []
            while i < n and '|' in lines[i] and lines[i].strip():
                rw = split_r(lines[i])
                while len(rw) < len(hdr): rw.append('')
                rows.append(rw[:len(hdr)]); i += 1
            out.append(('table', hdr, rows)); continue
        if stripped.startswith('>'):
            ql = []
            while i < n and lines[i].strip().startswith('>'):
                ql.append(re.sub(r'^>\s*', '', lines[i].strip())); i += 1
            out.append(('quote', clean_math(' '.join(ql)))); continue
        lm = re.match(r'^(\s*)([-*+]|\d+\.)\s+(.*)$', ln)
        if lm:
            items = []; ordered = lm.group(2)[0].isdigit()
            while i < n:
                m2 = re.match(r'^(\s*)([-*+]|\d+\.)\s+(.*)$', lines[i])
                if not m2: break
                items.append(clean_math(m2.group(3).strip())); i += 1
            out.append(('list', ordered, items)); continue
        pl = [stripped]; i += 1
        while i < n:
            nxt = lines[i].strip()
            if not nxt or nxt.startswith('#') or nxt.startswith('```') or nxt.startswith('>') or nxt in ('---', '***'): break
            if re.match(r'^([-*+]|\d+\.)\s+', nxt): break
            if '|' in nxt and i + 1 < n and re.match(r'^\|?[\s:\-|\+]+\|?$', lines[i+1].strip()): break
            pl.append(nxt); i += 1
        out.append(('para', clean_math(' '.join(pl))))
    return out

def inline_html(text):
    s = html_mod.escape(text)
    s = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
    s = re.sub(r'\*([^*]+)\*', r'<em>\1</em>', s)
    return s

# ---------------------------------------------------------------------
# 5. GENERATE PURE MARKDOWN MASTER BOOK (ZERO CUTS!)
# ---------------------------------------------------------------------
md_out = [
    "# LIBRO MAESTRO — VENTILACIÓN MECÁNICA LAB (Íntegro Sin Recortes)",
    "",
    f"> **Compilado automáticamente:** {datetime.now().strftime('%Y-%m-%d')} · **Repositorio:** `frverao-max/ventilacion-mecanica-lab`",
    f"> **Alcance:** 9 Partes · 15 documentos técnicos · 82 corridas empíricas CSV · {len(code_entries)} archivos completos de código fuente ({total_code_lines:,} líneas sin recortes).",
    "> **Regenerable con:** `python3 scripts/compile_master_book.py`",
    "",
    "---",
    "",
    "## Índice Maestro",
    ""
]

# Pre-build Markdown TOC
for b in BLOCKS:
    if b[0] == 'part':
        md_out.append(f"- **{b[2]} · {b[3]}**")
    elif b[0] == 'chapter':
        md_out.append(f"  - {b[2]}")
    elif b[0] == 'fullcode':
        md_out.append(f"  - `{b[3]}` ({b[7]:,} líneas)")

md_out.append("\n---\n")

# Build HTML & MD bodies in one pass
nav_entries = []
body_parts = []
sec_id_n = 0

def mk_id(text):
    global sec_id_n
    sec_id_n += 1
    return f"sec-{sec_id_n}-" + re.sub(r'[^a-z0-9]+', '-', text.lower()).strip('-')[:34]

def build_html(embed_base64=False):
    nav_list = []
    html_chunks = []
    global sec_id_n
    sec_id_n = 0

    for b in BLOCKS:
        k = b[0]
        if k == 'part':
            _, pid, plabel, ptitle, pintro = b
            is_code_part = (pid == 'parte-9')
            nav_list.append(('part', pid, f"{plabel} · {ptitle}", is_code_part))
            cls = "part-banner code-section" if is_code_part else "part-banner"
            html_chunks.append(
                f'<section id="{pid}" class="{cls}">'
                f'<div class="part-kicker">{html_mod.escape(plabel)}</div>'
                f'<h1>{html_mod.escape(ptitle)}</h1>'
                f'<p class="part-intro">{html_mod.escape(pintro)}</p>'
                f'</section>'
            )
        elif k == 'chapter':
            _, cid, ctitle = b
            nav_list.append(('chapter', cid, ctitle, False))
            html_chunks.append(f'<h2 id="{cid}" class="chap-h">{html_mod.escape(ctitle)}</h2>')
        elif k == 'md':
            for it in parse_md_blocks(b[1]):
                tk = it[0]
                if tk == 'heading':
                    _, hl, ht = it
                    if hl <= 2:
                        sid = mk_id(ht)
                        nav_list.append(('sub', sid, ht, False))
                        html_chunks.append(f'<h3 id="{sid}">{inline_html(ht)}</h3>')
                    else:
                        html_chunks.append(f'<h4>{inline_html(ht)}</h4>')
                elif tk == 'para':
                    html_chunks.append(f'<p>{inline_html(it[1])}</p>')
                elif tk == 'list':
                    tag = 'ol' if it[1] else 'ul'
                    lis = "".join(f'<li>{inline_html(x)}</li>' for x in it[2])
                    html_chunks.append(f'<{tag}>{lis}</{tag}>')
                elif tk == 'quote':
                    html_chunks.append(f'<blockquote>{inline_html(it[1])}</blockquote>')
                elif tk == 'table':
                    ths = "".join(f'<th>{inline_html(h)}</th>' for h in it[1])
                    trs = "".join('<tr>' + "".join(f'<td>{inline_html(c)}</td>' for c in r) + '</tr>' for r in it[2])
                    html_chunks.append(f'<div class="tbl-wrap"><table><thead><tr>{ths}</tr></thead><tbody>{trs}</tbody></table></div>')
                elif tk == 'code':
                    html_chunks.append(
                        f'<div class="code-box"><div class="code-head"><span>{html_mod.escape(it[1])}</span>'
                        f'<button class="copy-btn" onclick="copyCode(this)">📋 Copiar</button></div>'
                        f'<pre><code>{html_mod.escape(it[2])}</code></pre></div>'
                    )
        elif k == 'csv':
            _, ctitle, rel_csv = b
            with open(os.path.join(REPO, rel_csv), encoding="utf-8", newline="") as f:
                rows = list(csv.reader(f))
            hdr, body_r = rows[0], rows[1:]
            sid = mk_id(ctitle)
            nav_list.append(('sub', sid, ctitle, False))
            ths = "".join(f'<th>{html_mod.escape(h)}</th>' for h in hdr)
            trs = "".join('<tr>' + "".join(f'<td>{html_mod.escape(c)}</td>' for c in r) + '</tr>' for r in body_r)
            html_chunks.append(f'<h3 id="{sid}">{html_mod.escape(ctitle)}</h3><div class="tbl-wrap"><table><thead><tr>{ths}</tr></thead><tbody>{trs}</tbody></table></div>')
        elif k == 'snippet':
            _, title, lang, code_s = b
            html_chunks.append(
                f'<div class="code-box"><div class="code-head"><span>{html_mod.escape(title)}</span>'
                f'<button class="copy-btn" onclick="copyCode(this)">📋 Copiar código</button></div>'
                f'<pre><code>{html_mod.escape(code_s)}</code></pre></div>'
            )
        elif k == 'image':
            _, fname, cap = b
            img_path = os.path.join(LIBRO_IMG, fname)
            if embed_base64:
                b64 = base64.b64encode(open(img_path, "rb").read()).decode("ascii")
                src_attr = f"data:image/jpeg;base64,{b64}"
            else:
                src_attr = f"img/{fname}"
            html_chunks.append(
                f'<figure class="art-fig"><img src="{src_attr}" alt="{html_mod.escape(cap)}" loading="lazy" />'
                f'<figcaption>{html_mod.escape(cap)}</figcaption></figure>'
            )
        elif k == 'fullcode':
            _, cid, ctitle, rel, lang, desc, src, lcnt = b
            nav_list.append(('chapter', cid, f"{rel} ({lcnt:,} L)", True))
            html_chunks.append(
                f'<article id="{cid}" class="code-section full-file-module">'
                f'<h2 class="chap-h">{html_mod.escape(ctitle)}</h2>'
                f'<p class="file-desc">{html_mod.escape(desc)}</p>'
                f'<details class="file-details" open>'
                f'<summary class="code-head file-head">'
                f'<span>📄 {html_mod.escape(rel)} · <strong>{lcnt:,} líneas</strong> · {html_mod.escape(lang.upper())} (clic para plegar/desplegar)</span>'
                f'<button type="button" class="copy-btn" onclick="event.stopPropagation();copyFile(this)">📋 Copiar archivo</button>'
                f'</summary>'
                f'<pre class="full-pre"><code>{html_mod.escape(src)}</code></pre>'
                f'</details></article>'
            )

    nav_html = "".join(
        f'<a href="#{nid}" class="nav-link nav-{lvl}{" nav-code" if is_c else ""}" data-target="{nid}">{html_mod.escape(ntxt)}</a>'
        for lvl, nid, ntxt, is_c in nav_list
    )

    return f"""<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Libro Maestro Íntegro · Ventilación Mecánica Lab</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root {{
      --bg: #F3EDE4; --card: #FBF8F3; --soft: #E9E0D3; --border: #D5CAB8;
      --ink: #111418; --muted: #4B5563; --jade: #2C7A5B; --ochre: #A66F17; --terra: #CF5637;
      --code-bg: #181E27; --code-fg: #EEF3F9; --code-ac: #54E3E0;
    }}
    html.dark {{
      --bg: #151411; --card: #1E1D19; --soft: #272520; --border: #3B372E;
      --ink: #F5F2EA; --muted: #A9B2BE; --jade: #48B88C; --ochre: #E2A94B; --terra: #E87461;
      --code-bg: #0E1218; --code-fg: #F1F5F9; --code-ac: #54E3E0;
    }}
    * {{ box-sizing: border-box; }}
    html {{ scroll-behavior: smooth; font-size: 16px; }}
    body {{
      margin: 0; background: var(--bg); color: var(--ink);
      font-family: 'Barlow', system-ui, sans-serif; line-height: 1.6;
    }}
    body.hide-code .code-section, body.hide-code .nav-code {{ display: none !important; }}

    .layout {{ display: flex; min-height: 100vh; }}
    .sidebar {{
      width: 325px; flex-shrink: 0; position: sticky; top: 0; height: 100vh;
      background: var(--card); border-right: 2px solid var(--border);
      display: flex; flex-direction: column; z-index: 40;
    }}
    .sb-head {{ padding: 14px 14px 10px; border-bottom: 1.5px solid var(--border); }}
    .sb-brand {{
      font-family: 'Fraunces', serif; font-size: 1.12rem; font-weight: 700; color: var(--jade);
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
    }}
    .sb-sub {{ font-size: 0.76rem; color: var(--muted); margin-top: 2px; line-height: 1.35; }}
    .sb-search {{
      width: 100%; margin-top: 9px; padding: 7px 11px; border-radius: 999px;
      border: 1.8px solid var(--border); background: var(--bg); color: var(--ink);
      font-size: 0.82rem; outline: none;
    }}
    .sb-search:focus {{ border-color: var(--jade); }}
    .sb-tools {{ display: flex; gap: 5px; margin-top: 8px; flex-wrap: wrap; }}
    .btn {{
      font-size: 0.73rem; font-weight: 700; padding: 5px 9px; border-radius: 999px;
      border: 1.5px solid var(--border); background: var(--soft); color: var(--ink);
      cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 4px;
    }}
    .btn-primary {{ background: var(--jade); color: #fff; border-color: var(--jade); }}
    .btn-ochre {{ background: var(--ochre); color: #fff; border-color: var(--ochre); }}
    .btn[data-active="true"] {{ background: var(--terra); color: #fff; border-color: var(--terra); }}
    .btn:hover {{ opacity: 0.9; }}
    .sb-nav {{ flex: 1; overflow-y: auto; padding: 8px 10px 28px; }}
    .nav-link {{
      display: block; text-decoration: none; color: var(--muted); border-radius: 8px;
      padding: 4px 8px; margin: 1px 0; transition: background 0.12s, color 0.12s;
    }}
    .nav-link:hover {{ background: var(--soft); color: var(--ink); }}
    .nav-link.active {{ background: color-mix(in srgb, var(--jade) 16%, transparent); color: var(--jade); font-weight: 700; }}
    .nav-part {{
      font-size: 0.76rem; font-weight: 800; color: var(--jade); margin-top: 11px;
      text-transform: uppercase; letter-spacing: 0.03em; border-top: 1px solid var(--border); padding-top: 8px;
    }}
    .nav-part:first-child {{ margin-top: 2px; border-top: 0; padding-top: 4px; }}
    .nav-chapter {{ font-size: 0.82rem; font-weight: 600; color: var(--ink); padding-left: 10px; }}
    .nav-sub {{ font-size: 0.74rem; padding-left: 20px; color: var(--muted); }}
    .nav-link.hidden {{ display: none; }}

    .content {{
      flex: 1; min-width: 0; max-width: 980px; margin: 0 auto; padding: 24px 34px 90px;
    }}
    .mobile-bar {{
      display: none; position: sticky; top: 0; z-index: 30;
      background: var(--card); border-bottom: 1.8px solid var(--border);
      padding: 9px 12px; align-items: center; justify-content: space-between; gap: 6px;
    }}
    .hero-stats {{
      display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px;
      margin-bottom: 24px;
    }}
    .stat-card {{
      background: var(--card); border: 1.8px solid var(--border); border-radius: 16px; padding: 12px 14px;
    }}
    .stat-num {{ font-family: 'IBM Plex Mono', monospace; font-size: 1.25rem; font-weight: 700; color: var(--jade); }}
    .stat-lbl {{ font-size: 0.76rem; color: var(--muted); }}
    .part-banner {{
      margin: 42px 0 20px; padding: 20px 22px; border-radius: 20px;
      background: var(--card); border: 2px solid var(--border); border-top: 5px solid var(--jade);
      scroll-margin-top: 16px;
    }}
    .part-kicker {{
      font-family: 'IBM Plex Mono', monospace; font-size: 0.76rem; font-weight: 700;
      color: var(--ochre); letter-spacing: 0.08em;
    }}
    h1 {{ font-family: 'Fraunces', serif; font-size: 1.75rem; line-height: 1.2; margin: 5px 0 8px; color: var(--jade); }}
    .part-intro {{ margin: 0; color: var(--muted); font-size: 0.96rem; }}
    h2.chap-h {{
      font-family: 'Fraunces', serif; font-size: 1.32rem; margin: 30px 0 10px;
      padding-bottom: 5px; border-bottom: 2px solid var(--border); color: var(--ink);
      scroll-margin-top: 18px;
    }}
    h3 {{ font-size: 1.05rem; margin: 20px 0 8px; color: var(--ochre); font-weight: 700; scroll-margin-top: 18px; }}
    h4 {{ font-size: 0.95rem; margin: 14px 0 5px; color: var(--jade); }}
    p {{ margin: 0 0 9px; }}
    ul, ol {{ margin: 0 0 11px; padding-left: 22px; }}
    li {{ margin-bottom: 3px; }}
    code {{
      font-family: 'IBM Plex Mono', monospace; font-size: 0.84em;
      background: var(--soft); padding: 1px 5px; border-radius: 5px; color: var(--jade);
    }}
    blockquote {{
      margin: 12px 0; padding: 10px 14px; border-left: 4px solid var(--ochre);
      background: var(--card); border-radius: 0 12px 12px 0; font-size: 0.92rem;
    }}
    .tbl-wrap {{
      overflow-x: auto; margin: 10px 0 16px; border-radius: 14px;
      border: 1.6px solid var(--border); background: var(--card);
    }}
    table {{ width: 100%; border-collapse: collapse; font-size: 0.83rem; }}
    th {{ background: var(--jade); color: #fff; text-align: left; padding: 7px 9px; font-weight: 700; }}
    td {{ padding: 6px 9px; border-top: 1px solid var(--border); vertical-align: top; }}
    tr:nth-child(even) td {{ background: color-mix(in srgb, var(--soft) 35%, transparent); }}
    .code-box, .file-details {{
      margin: 12px 0 18px; border-radius: 14px; overflow: hidden;
      background: var(--code-bg); border: 1.5px solid var(--border);
    }}
    .code-head {{
      display: flex; justify-content: space-between; align-items: center; gap: 8px;
      padding: 8px 12px; background: rgba(255,255,255,0.06);
      font-family: 'IBM Plex Mono', monospace; font-size: 0.77rem; color: var(--code-ac);
      cursor: pointer; list-style: none;
    }}
    .code-head::-webkit-details-marker {{ display: none; }}
    .copy-btn {{
      background: var(--jade); color: #fff; border: 0; border-radius: 999px;
      padding: 4px 10px; font-size: 0.72rem; font-weight: 700; cursor: pointer; shrink: 0; white-space: nowrap;
    }}
    pre {{
      margin: 0; padding: 12px 14px; overflow-x: auto;
      font-family: 'IBM Plex Mono', monospace; font-size: 0.77rem; line-height: 1.42;
      color: var(--code-fg);
    }}
    .full-pre {{ max-height: 540px; overflow: auto; }}
    pre code {{ background: none; color: inherit; padding: 0; }}
    .file-desc {{ font-size: 0.88rem; color: var(--muted); margin-bottom: 6px; }}
    .art-fig {{
      margin: 14px 0 20px; padding: 12px; border-radius: 16px;
      background: var(--card); border: 1.8px solid var(--border); text-align: center;
    }}
    .art-fig img {{ max-width: 100%; border-radius: 10px; display: block; margin: 0 auto; }}
    .art-fig figcaption {{ font-size: 0.83rem; color: var(--muted); margin-top: 7px; font-style: italic; }}
    #search-hits {{ font-size: 0.74rem; color: var(--ochre); margin-top: 4px; font-weight: 600; min-height: 1.1em; }}

    @media (max-width: 960px) {{
      .mobile-bar {{ display: flex; }}
      .sidebar {{ position: fixed; left: -340px; transition: left 0.2s ease; box-shadow: 8px 0 28px rgba(0,0,0,0.3); }}
      .sidebar.open {{ left: 0; }}
      .content {{ padding: 16px 14px 70px; }}
    }}
    @media print {{
      .sidebar, .mobile-bar, .copy-btn {{ display: none !important; }}
      body {{ background: #fff; color: #111; font-size: 10.5pt; }}
      .content {{ max-width: 100%; padding: 0; }}
      .part-banner {{ break-before: page; border: 1.5px solid #2C7A5B; background: #FBF8F3; }}
      .part-banner:first-of-type {{ break-before: auto; }}
      .full-pre {{ max-height: none; overflow: visible; white-space: pre-wrap; word-break: break-word; }}
      .code-box, .file-details {{ background: #F7F7F7; color: #111; border: 1px solid #CCC; }}
      pre {{ color: #111; font-size: 7.5pt; }}
      .code-head {{ background: #EAEAEA; color: #111; }}
      a {{ color: #111; text-decoration: none; }}
    }}
  </style>
</head>
<body>
  <div class="mobile-bar">
    <button class="btn btn-primary" onclick="document.getElementById('sb').classList.toggle('open')">☰ Índice</button>
    <strong style="font-family:'Fraunces',serif;color:var(--jade);font-size:0.92rem;">Libro Maestro · VM Lab</strong>
    <div style="display:flex;gap:5px;">
      <button class="btn" onclick="toggleCode()">👁 Código</button>
      <button class="btn" onclick="window.print()">🖨️</button>
    </div>
  </div>

  <div class="layout">
    <aside id="sb" class="sidebar">
      <div class="sb-head">
        <div class="sb-brand">
          <span>📘 Libro Maestro VM</span>
          <button class="btn" onclick="toggleTheme()" title="Modo Día / Noche">☾ / ☀</button>
        </div>
        <div class="sb-sub">9 Partes · {len(nav_list)} secciones · {len(code_entries)} archivos completos ({total_code_lines:,} líneas sin recortes)</div>
        <input id="nav-search" class="sb-search" type="search" placeholder="Buscar en índice (xLung, APRV, PEEP, código)..." />
        <div id="search-hits"></div>
        <div class="sb-tools">
          <button id="btn-toggle-code" class="btn" data-active="false" onclick="toggleCode()">👁 Ocultar código</button>
          <button class="btn btn-primary" onclick="window.print()">🖨️ Imprimir / PDF</button>
          <a class="btn btn-ochre" href="https://github.com/frverao-max/ventilacion-mecanica-lab/raw/main/docs/LIBRO_MAESTRO_VENTILACION_MECANICA.md">⬇ .md</a>
          <a class="btn" href="https://github.com/frverao-max/ventilacion-mecanica-lab/raw/main/word/00_Manual_Maestro_Libro_Ventilacion_Mecanica_Lab.docx">⬇ .docx</a>
        </div>
      </div>
      <nav class="sb-nav" id="sb-nav">{nav_html}</nav>
    </aside>

    <main class="content">
      <div class="hero-stats">
        <div class="stat-card"><div class="stat-num">8 / 9</div><div class="stat-lbl">Ecosistemas / Simuladores auditados</div></div>
        <div class="stat-card"><div class="stat-num">82</div><div class="stat-lbl">Corridas empíricas CSV medidas</div></div>
        <div class="stat-card"><div class="stat-num">4</div><div class="stat-lbl">Simuladores propios en producción</div></div>
        <div class="stat-card"><div class="stat-num">{total_code_lines:,}</div><div class="stat-lbl">Líneas de código fuente sin recortes</div></div>
      </div>
      {"".join(html_chunks)}
    </main>
  </div>

  <script>
    function toggleTheme() {{
      document.documentElement.classList.toggle('dark');
      try {{ localStorage.setItem('vm_book_dark', document.documentElement.classList.contains('dark') ? '1' : '0'); }} catch {{}}
    }}
    try {{ if (localStorage.getItem('vm_book_dark') === '1') document.documentElement.classList.add('dark'); }} catch {{}}

    function toggleCode() {{
      const hidden = document.body.classList.toggle('hide-code');
      const btn = document.getElementById('btn-toggle-code');
      if (btn) {{
        btn.dataset.active = hidden ? 'true' : 'false';
        btn.textContent = hidden ? '👁 Mostrar código' : '👁 Ocultar código';
      }}
    }}

    function copyText(btn, text) {{
      navigator.clipboard?.writeText(text);
      const old = btn.textContent;
      btn.textContent = '✓ Copiado';
      setTimeout(() => btn.textContent = old, 1400);
    }}
    function copyCode(btn) {{
      copyText(btn, btn.closest('.code-box').querySelector('code').textContent);
    }}
    function copyFile(btn) {{
      copyText(btn, btn.closest('.file-details').querySelector('code').textContent);
    }}

    const search = document.getElementById('nav-search');
    const hitsEl = document.getElementById('search-hits');
    const links = [...document.querySelectorAll('.nav-link')];
    search.addEventListener('input', () => {{
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      links.forEach(a => {{
        const match = !q || a.textContent.toLowerCase().includes(q);
        a.classList.toggle('hidden', !match);
        if (match) shown++;
      }});
      hitsEl.textContent = q ? `${{shown}} secciones coinciden con "${{search.value.trim()}}"` : '';
    }});

    links.forEach(a => a.addEventListener('click', () => document.getElementById('sb').classList.remove('open')));

    const targets = links.map(a => document.getElementById(a.dataset.target)).filter(Boolean);
    const obs = new IntersectionObserver(entries => {{
      entries.forEach(e => {{
        if (e.isIntersecting) {{
          links.forEach(l => l.classList.toggle('active', l.dataset.target === e.target.id));
        }}
      }});
    }}, {{ rootMargin: '-10% 0px -78% 0px' }});
    targets.forEach(t => obs.observe(t));
  </script>
</body>
</html>
"""

# Build pure Markdown output (zero cuts!)
for b in BLOCKS:
    k = b[0]
    if k == 'part':
        _, pid, plabel, ptitle, pintro = b
        md_out.append(f"\n---\n\n# {plabel} · {ptitle}\n\n> {pintro}\n")
    elif k == 'chapter':
        _, cid, ctitle = b
        md_out.append(f"\n## {ctitle}\n")
    elif k == 'md':
        md_out.append(b[1] + "\n")
    elif k == 'csv':
        _, ctitle, rel_csv = b
        with open(os.path.join(REPO, rel_csv), encoding="utf-8", newline="") as f:
            rows = list(csv.reader(f))
        hdr, body_r = rows[0], rows[1:]
        md_out.append(f"\n### {ctitle}\n")
        md_out.append("| " + " | ".join(hdr) + " |")
        md_out.append("| " + " | ".join(["---"] * len(hdr)) + " |")
        for r in body_r:
            md_out.append("| " + " | ".join(c.replace("|", "/") for c in r) + " |")
        md_out.append("")
    elif k == 'snippet':
        _, title, lang, code_s = b
        md_out.append(f"\n### {title}\n\n```{lang}\n{code_s}\n```\n")
    elif k == 'image':
        _, fname, cap = b
        md_out.append(f"\n![{cap}](../libro/img/{fname})\n*{cap}*\n")
    elif k == 'fullcode':
        _, cid, ctitle, rel, lang, desc, src, lcnt = b
        fence = "````" if "```" in src else "```"
        md_out.append(f"\n## {ctitle}\n\n_{desc}_\n\n{fence}{lang}\n{src}\n{fence}\n")

md_final = "\n".join(md_out)
with open(DOCS_OUT, "w", encoding="utf-8") as f:
    f.write(md_final)

html_repo = build_html(embed_base64=False)
with open(HTML_OUT, "w", encoding="utf-8") as f:
    f.write(html_repo)

print(f"MARKDOWN OK: {DOCS_OUT} ({os.path.getsize(DOCS_OUT)/1024:.1f} KB | {len(md_final.splitlines()):,} lines)")
print(f"HTML REPO OK: {HTML_OUT} ({os.path.getsize(HTML_OUT)/1024:.1f} KB | {total_code_lines:,} lines of source code)")

# Optional export copies to artifact directory (with base64-inlined images for 100% offline portability!)
if "--artifact-dir" in sys.argv:
    ad = sys.argv[sys.argv.index("--artifact-dir") + 1]
    os.makedirs(ad, exist_ok=True)
    art_html = os.path.join(ad, "libro_maestro_ventilacion_mecanica.html")
    art_md = os.path.join(ad, "libro_maestro_ventilacion_mecanica.md")
    with open(art_html, "w", encoding="utf-8") as f:
        f.write(build_html(embed_base64=True))
    with open(art_md, "w", encoding="utf-8") as f:
        f.write(md_final)
    print(f"ARTIFACT HTML OK: {art_html} ({os.path.getsize(art_html)/1024:.1f} KB)")
    print(f"ARTIFACT MD OK: {art_md} ({os.path.getsize(art_md)/1024:.1f} KB)")


````
