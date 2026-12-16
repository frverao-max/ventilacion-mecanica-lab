# Ventilación Mecánica Lab — Ingeniería Inversa de 8 Ecosistemas y Simulador Didáctico

Base de conocimiento técnica, datasets experimentales y simulador interactivo de ventilación mecánica en tiempo real construido a partir de la ingeniería inversa exhaustiva de **8 plataformas de simulación clínica** (**9 simuladores web/open-source + planillas VBA de Vanderbilt**).

> **Simuladores en vivo (GitHub Pages)**: accesibles desde cualquier PC o celular en:
> - **APRV Paso a Paso (4 Niveles Visuales — de Cero a Experto)**: `https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-basico/`
> - **Simulador PB-980 Beca (Reclutamiento PEEP + Sobredistensión + Paradoja FR)**: `https://frverao-max.github.io/ventilacion-mecanica-lab/pb980/`
> - Simulador General v2.0 (6 modos): `https://frverao-max.github.io/ventilacion-mecanica-lab/`
> - **Simulador Dedicado APRV / TCAV™ v2.0**: `https://frverao-max.github.io/ventilacion-mecanica-lab/aprv/`

---

## Estructura del Repositorio

```text
ventilacion-mecanica-lab/
├── README.md                                  # Este índice maestro
├── index.html                                 # Simulador Interactivo v2.0 (6 modos)
├── aprv-basico/
│   └── index.html                             # Guía Visual Interactiva APRV Paso a Paso (4 niveles: básico → TCAV → Rayos X)
├── pb980/
│   └── index.html                             # Simulador PB-980 Beca (reclutamiento PEEP automático, umbral sobredistensión, paradoja FR→CO₂)
├── aprv/
│   └── index.html                             # Simulador Didáctico APRV / TCAV™ v2.0 (guía sencilla, siglas ?, narrador vivo, VD/VT dinámico, PL, Pendelluft)
├── simulator/
│   └── index.html                             # Copia organizada del Simulador Interactivo v2.0
├── word/
│   ├── 01_Combinaciones_Pendelluft_EspacioMuerto_y_Glosario_Siglas.docx
│   └── 02_Guia_Sencilla_APRV_y_Auditoria_Simuladores_Externos.docx
├── docs/
│   ├── 00_matriz_comparativa_global.md        # Comparación lado a lado de los 8 ecosistemas / 9 simuladores
│   ├── 01_xlung.md                            # xLung Live & Classic (4 modos, 11 perfiles, Davenport, Xpharma)
│   ├── 02_rtmaven.md                          # RTMaven (6 modos, Pes/PL, EFL, Stress Index, EIT, 14 escenarios)
│   ├── 03_society_mv.md                       # SMV Vento (Poder Mecánico 5 comp., P-V histéresis) + Ben Fabry
│   ├── 04_icu360_ventilator_os.md             # ICU 360 Ventilator OS (5 lóbulos regionales, C_L + C_cw en serie)
│   ├── 05_canvent_vanderbilt.md               # Vanderbilt CANVENT / SAVE-ME (100 pacientes, MAP/CO/fluidos)
│   ├── 06_venteducation.md                    # VentEducation / VentSim (14 modos Inv/VNI, fugas, secreciones)
│   ├── 07_tracingsmd.md                       # TracingsMD (Kitware Pulse 4.3.2, cinética CO₂/O₂, ABG real)
│   ├── 08_matriz_combinaciones_fisiologia.md  # Manual maestro: 15 modos, matrices causa→efecto, 9 asincronías y ecuaciones
│   ├── 09_open_vent_sim.md                    # Open Vent Sim v3.12 MIT (código fuente: 4 máquinas, NAVA/EAdi, Starling, Cipulli 2026)
│   ├── 10_fisiologia_fisica_respiratoria.md   # Tratado de fisiología y física respiratoria (aire → alvéolo → mitocondria)
│   ├── 11_fisiopatologia_entidades_y_combinaciones.md # EPOC, Asma, Fibrosis, SDRA, CPFE, ACO y combinaciones estructurales
│   ├── 12_revision_sistematica_aprv.md        # Revisión sistemática y crítica del modo APRV (1987–2026: beneficios y daños)
│   ├── 13_glosario_siglas.md                  # Glosario completo de siglas en ventilación mecánica, fisiología y APRV
│   └── 14_auditoria_simuladores_aprv.md       # Auditoría experimental en vivo de 5 simuladores externos de APRV (31 corridas)
└── data/
    ├── simuladores_catalogo.json              # Catálogo estructurado en JSON de los 9 simuladores
    ├── experimentos_respuestas.csv            # Dataset CSV con 51 corridas empíricas entrada → salida
    └── experimentos_aprv_externos.csv         # Dataset CSV con 31 combinaciones APRV medidas en RTMaven, SMV Vento y VentSim
```

---

## Qué Incluye Nuestro Simulador Interactivo (`index.html`)

Integra en una sola herramienta autocontenida (200 Hz, sin servidor externo y con soporte claro/oscuro) las mejores capacidades fisiológicas extraídas de los 7 ecosistemas:

- **6 Modos Ventilatorios**: `A/C VCV` (onda cuadrada, rampa 50%, rampa 0%), `A/C PCV`, **`PRVC` (`PC-CMVa` adaptativo)**, `PSV`, `CPAP` y **`APRV` (`P-high / P-low / T-high / T-low`)**.
- **Mecánica Pulmonar y Pared Torácica**: Ecuación de movimiento con $C_L$ y $C_{\text{cw}}$ en serie, **Presión Esofágica ($P_{\text{es}}$) y Transpulmonar ($P_L$)**, $P_{\text{alv}}$, $P_{\text{mus}}$, **Fuga de circuito (%)** y **Secreciones (diente de sierra)**.
- **Hemodinámica Cardiopulmonar (CANVENT / Pulse)**: **Gasto Cardíaco (`CO`)**, **Presión Arterial Media (`MAP`)**, FC barorrefleja y **Bolo de Fluidos (500 mL)** para observar la caída de MAP por PEEP/Auto-PEEP y su corrección.
- **Libro Contable de Poder Mecánico en 5 Componentes (SMV Vento)**: Total, Estático, Tidal/Elástico, Resistivo y Transpulmonar.
- **Intercambio Gaseoso Completo (xLung)**: 11 perfiles clínicos, 6 altitudes, 7 trastornos metabólicos, Decúbito Supino/Prono, Respuesta a PEEP, **Nomograma Ácido-Base de Davenport**, Capnografía 4 fases, **Xpharma (Cisatracurio)** y banco de 5 asincronías.
- **4 Vistas y Tutor Didáctico**: Curvas en vivo (con cursor al pausar), Bucles P–V y F–V, Gasometría + Davenport, y Pulmón Animado con **Inspector de Ecuaciones en Vivo** + **8 Alarmas configurables**.

---

## Cómo Seguir Trabajando desde Cualquier PC

1. **Solo leer apuntes o tablas**: entra a `https://github.com/frverao-max/ventilacion-mecanica-lab` desde cualquier navegador.
2. **Editar desde cualquier PC sin instalar nada**: abre el repositorio en GitHub y presiona la tecla `.` (punto) para abrir el editor online `github.dev`.
3. **Trabajar en local**:
   ```bash
   git clone https://github.com/frverao-max/ventilacion-mecanica-lab.git
   ```
