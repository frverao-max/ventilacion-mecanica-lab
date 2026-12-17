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
     "Sistema de Diseño Compartido v3.0 — 8 Paletas, 6 Tipografías y 4 Tamaños Estables (0 px layout shift)"),
    ("assets/vm-controls-engine.js", "javascript",
     "Motor Compartido de Controles Interactivos v3.0 — 10 Arquitecturas (Barra Táctil, Fader, LED, Dial Braun, Arco 180°, Jog, Doble Paso, Teclado, Chips, Mix Grafito)"),
    ("assets/vm-live-feedback.css", "css",
     "Estilos de Retroalimentación Viva — Barra fija de cambios y ventana emergente acoplada sin desplazar curvas"),
    ("assets/vm-live-feedback.js", "javascript",
     "Motor de Retroalimentación Causa → Efecto en Tiempo Real (con guardas anti-colisión)"),
    ("assets/vm-clinical-suite.css", "css",
     "Estilos de la Suite Clínica PB-980 / Hamilton (Bezel inferior, Dock de 6 Asincronías, Banner de Alarmas, HUD OSCE y Consola Modal)"),
    ("assets/vm-clinical-suite.js", "javascript",
     "Motor Clínico Unificado — Pausas Insp/Esp físicas, O₂ 100%, 6 Asincronías + IntelliSync+, ASV (Otis 1950 + Mead), Alarmas reales, Calibración SST y 6 Casos OSCE"),
    ("pb980/index.html", "html",
     "Simulador 1 · PB-980 / Hamilton Beca (Modelo Rodrigo: reclutamiento PEEP automático, umbral sobredistensión, paradoja FR→CO₂, Suite Clínica completa)"),
    ("index.html", "html",
     "Simulador 2 · Simulador General Multi-Modo v2.0 (VCV, PCV, PRVC, PSV, CPAP, APRV, Davenport, Poder Mecánico, Cisatracurio y Suite Clínica)"),
    ("aprv-basico/index.html", "html",
     "Simulador 3 · APRV Paso a Paso en 6 Pasos (Sano → SDRA → APRV, física continua Paw vs Palv, retroceso elástico, regla fija 16 s, corte 75% y Malla de Mead)"),
    ("aprv/index.html", "html",
     "Simulador 4 · APRV / TCAV™ UCI Avanzado (PIA/Ptp Pac A vs B, DO₂, POCUS VD, SDRA focal, Pendelluft oculto, pulmón continuo RC y Suite Clínica)"),
    ("aprv-monitor/index.html", "html",
     "Simulador 5 · Monitor Ventilatorio APRV RC (3 curvas, regla fija en segundos reales anti-mareo, Paw vs Palv punteada roja, auto-escala de flujo y Suite Clínica)"),
    ("aprv-beca/index.html", "html",
     "Simulador 6 · APRV Beca v2.4 (Cabina PB-980 BiLevel / Hamilton, Sano vs Enfermo en vivo, Paw vs Palv, modelo Rodrigo en APRV y Suite Clínica)"),
    ("aprv-anatomia/index.html", "html",
     "Simulador 7 · Atlas Fisiopatológico APRV (Ventilador Paw/Palv RC → Corrugado → TOT Poiseuille → 3 Zonas asimétricas → Zonas de West Pa vs PA vs Pv → DO₂)"),
    ("data/simuladores_catalogo.json", "json",
     "Catálogo Estructurado JSON de los 8 Ecosistemas / 9 Simuladores Externos Auditados"),
    ("data/experimentos_respuestas.csv", "csv",
     "Dataset Empírico Completo #1 — 51 Corridas Entrada → Salida en Simuladores Externos"),
    ("data/experimentos_aprv_externos.csv", "csv",
     "Dataset Empírico Completo #2 — 31 Combinaciones APRV Medidas en Vivo (RTMaven, SMV Vento, VentSim)"),
    ("scripts/compile_master_book.py", "python",
     "Script Compilador Regenerable de este Libro Maestro Edición 2.0 (HTML/PDF + Markdown puro)")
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
# 3. ASSEMBLE FULL BOOK STRUCTURE (EDICIÓN 2.0 — 11 PARTES)
# ---------------------------------------------------------------------
BLOCKS = []

# PARTE I
BLOCKS.append(('part', 'parte-1', 'PARTE I', 'Ingreso a GitHub, Arquitectura y Fichas de Evolución del Proyecto',
               'Puerta de entrada desde cero para operar el repositorio en cualquier PC o celular, mapa completo de las 11 URLs activas y registro cronológico íntegro de todos los commits (v1.0 → Edición 2.0).'))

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

### Mapa de URLs públicas activas en GitHub Pages (11 recursos)
| # | Módulo | Carpeta / Archivo | URL Pública HTTPS | Propósito |
| --- | --- | --- | --- | --- |
| **1** | **PB-980 / Hamilton Beca** *(Modelo Rodrigo)* | `pb980/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/pb980/` | Clases de beca: PEEP auto-reclutamiento, sobredistensión, Suite Clínica + 6 Asincronías + ASV + OSCE |
| **2** | **Simulador General v2.0 (6 Modos)** | `index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/` | Laboratorio integral (VCV, PCV, PRVC, PSV, CPAP, APRV, Davenport, Poder Mecánico + Suite Clínica) |
| **3** | **APRV Paso a Paso (6 Pasos)** | `aprv-basico/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-basico/` | Aprendizaje guiado Sano → SDRA → APRV, Paw vs Palv, retroceso elástico y corte 75% |
| **4** | **Simulador APRV / TCAV™ Pro** | `aprv/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/aprv/` | Entrenamiento UCI (PIA/Ptp, POCUS VD, DO₂, P-SILI, Pendelluft + Suite Clínica) |
| **5** | **Monitor Ventilatorio APRV RC** | `aprv-monitor/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-monitor/` | 3 curvas (Paw+Palv, Flujo, Volumen), regla fija anti-mareo 16 s y Suite Clínica |
| **6** | **APRV Beca v2.4 (Sano vs Enfermo)** | `aprv-beca/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-beca/` | Cabina compacta PB-980 BiLevel/Hamilton, Sano vs Enfermo, modelo Rodrigo y Suite Clínica |
| **7** | **Atlas Fisiopatológico APRV (West)** | `aprv-anatomia/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-anatomia/` | Ventilador (Paw/Palv RC) → TOT → 3 Zonas → Zonas de West (`Pa vs PA vs Pv`) → `DO₂` |
| **8** | **Libro Maestro Interactivo v2.0** | `libro/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/libro/` | Este Libro completo con barra lateral, buscador, PDF y código íntegro |
| **9** | **Configurador de Identidad Visual** | `estilo/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/estilo/` | Estudio de paletas, tipografías y arquitecturas de controles |
| **10** | **Catálogo de Tipografías** | `tipografia/index.html` | `https://frverao-max.github.io/ventilacion-mecanica-lab/tipografia/` | Comparador de familias tipográficas clínicas y editoriales |
| **11** | **Repositorio Maestro GitHub** | `/` | `https://github.com/frverao-max/ventilacion-mecanica-lab` | Código fuente, apuntes `docs/`, datasets `data/` y documentos `word/` |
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

# PARTE VI: EVOLUCIÓN APRV AVANZADA (PAW VS PALV, REGLA FIJA, BECA & ATLAS WEST)
BLOCKS.append(('part', 'parte-6', 'PARTE VI', 'Física Continua APRV (Paw vs Palv), Regla Fija Anti-Mareo y Atlas Vascular (West)',
               'Cómo resolvimos el mareo de la escala elástica mediante regla fija de 16 s, por qué la liberación APRV NO es un golpe violento 0→28 (física periódica RC y retroceso elástico ◯→○→◯ ≠ ◯→·→◯), el modelo automático de Rodrigo en APRV Beca y la batalla vascular Pa vs PA vs Pv → DO₂.'))
BLOCKS.append(('chapter', 'cap-6-1', '6.1 Física Continua RC (Paw vs Palv), Regla Fija, Modelo Rodrigo y Atlas de West'))
BLOCKS.append(('md', read_doc_body('docs/15_aprv_fisica_continua_palv_regla_fija_west.md')))

# PARTE VII: SUITE CLÍNICA PB-980 / HAMILTON, 6 ASINCRONÍAS + INTELLISYNC+, ASV Y CASOS OSCE
BLOCKS.append(('part', 'parte-7', 'PARTE VII', 'Suite Clínica PB-980 / Hamilton, 6 Asincronías en Vivo, ASV (Otis) y Casos OSCE',
               'Réplica funcional clean-room de la consola clínica real: pausas físicas inspiratoria/espiratoria, O₂ 100%, alarmas configurables, calibración pre-uso SST, modo ASV (Otis + Mead con Ventana de Seguridad), 6 asincronías inyectables + IntelliSync+ y 6 casos clínicos evolutivos con puntaje 0–100.'))
BLOCKS.append(('chapter', 'cap-7-1', '7.1 Consola Clínica, Pausas Físicas, ASV (Otis+Mead), 6 Asincronías + IntelliSync+ y Casos OSCE'))
BLOCKS.append(('md', read_doc_body('docs/16_suite_clinica_pb980_hamilton_asincronias_asv_osce.md')))

# PARTE VIII: BENCHMARK DE MERCADO, LECCIONES DE INGENIERÍA E INTEGRACIÓN WEB
BLOCKS.append(('part', 'parte-8', 'PARTE VIII', 'Benchmark de Mercado, Lecciones de Ingeniería e Integración Web',
               'Comparativa honesta frente a xLung, VenTrainer, ASL 5000 e ICU360, aprendizajes de estabilidad visual (0 px shift) y verificación en vivo, más códigos listos para incrustar los simuladores en tu página web.'))

BLOCKS.append(('chapter', 'cap-8-1', '8.1 Benchmark de Mercado, Studio Personalization v3.0 y Lecciones de Ingeniería'))
BLOCKS.append(('md', read_doc_body('docs/17_benchmark_mercado_y_lecciones_ingenieria.md')))

BLOCKS.append(('chapter', 'cap-8-2', '8.2 Códigos Listos para Pegar en Tu Futura Página Web (Tarjetas + Iframe)'))
BLOCKS.append(('snippet', 'HTML listo para pegar: Portada de Tarjetas + Simulador Incrustado (<iframe>)', 'html',
"""<!-- OPCIÓN 1: GRILLA DE TARJETAS (COPIAR Y PEGAR EN TU WEB) -->
<section style="max-width:1100px;margin:2rem auto;font-family:sans-serif;color:#111418;">
  <h2 style="margin-bottom:0.4rem;color:#2C7A5B;">Simuladores Interactivos de Ventilación Mecánica</h2>
  <p style="margin-top:0;color:#4B5563;">Ruta docente progresiva con Suite Clínica PB-980/Hamilton, 6 Asincronías y Casos OSCE.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;">
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/pb980/" target="_blank" rel="noopener"
       style="padding:16px;border:2px solid #2C7A5B;border-radius:16px;background:#FBF8F3;text-decoration:none;color:inherit;">
      <strong style="color:#2C7A5B;">1 · Beca PB-980 / Hamilton</strong>
      <p style="font-size:13px;color:#4B5563;">Reclutamiento PEEP automático, sobredistensión, Pausas, ASV, 6 Asincronías y Casos OSCE.</p>
    </a>
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/" target="_blank" rel="noopener"
       style="padding:16px;border:2px solid #C78B28;border-radius:16px;background:#FBF8F3;text-decoration:none;color:inherit;">
      <strong style="color:#A66F17;">2 · Laboratorio 6 Modos v2.0</strong>
      <p style="font-size:13px;color:#4B5563;">VCV, PCV, PRVC, PSV, CPAP, APRV, Davenport, Poder Mecánico y Suite Clínica.</p>
    </a>
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-basico/" target="_blank" rel="noopener"
       style="padding:16px;border:2px solid #2C7A5B;border-radius:16px;background:#FBF8F3;text-decoration:none;color:inherit;">
      <strong style="color:#2C7A5B;">3 · APRV Paso a Paso (6 Pasos)</strong>
      <p style="font-size:13px;color:#4B5563;">Sano → SDRA → APRV, Paw vs Palv, retroceso elástico, corte 75% y peligros.</p>
    </a>
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-beca/" target="_blank" rel="noopener"
       style="padding:16px;border:2px solid #2C7A5B;border-radius:16px;background:#FBF8F3;text-decoration:none;color:inherit;">
      <strong style="color:#2C7A5B;">4 · APRV Beca (Sano vs Enfermo)</strong>
      <p style="font-size:13px;color:#4B5563;">Cabina PB-980 BiLevel/Hamilton, regla fija 16 s, Paw vs Palv y modelo Rodrigo.</p>
    </a>
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/aprv-anatomia/" target="_blank" rel="noopener"
       style="padding:16px;border:2px solid #C78B28;border-radius:16px;background:#FBF8F3;text-decoration:none;color:inherit;">
      <strong style="color:#A66F17;">5 · Atlas Fisiopatológico APRV</strong>
      <p style="font-size:13px;color:#4B5563;">Ventilador → TOT → 3 Zonas asimétricas → Zonas de West (Pa vs PA vs Pv) → DO₂.</p>
    </a>
  </div>
  <p style="font-size:12px;color:#6B7280;margin-top:12px;">
    Aviso docente: Herramientas exclusivamente educativas de fisiología; no sustituyen juicio clínico ni se usan en pacientes reales.
  </p>
</section>

<!-- OPCIÓN 2: INCRUSTAR UN SIMULADOR EN VIVO CON IFRAME -->
<div style="border:2px solid #D5CAB8;border-radius:18px;overflow:hidden;background:#F3EDE4;">
  <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 14px;background:#FBF8F3;border-bottom:1px solid #D5CAB8;font-family:sans-serif;font-size:13px;">
    <strong>PB-980 / Hamilton Beca · Simulador Interactivo</strong>
    <a href="https://frverao-max.github.io/ventilacion-mecanica-lab/pb980/" target="_blank" rel="noopener" style="color:#2C7A5B;font-weight:700;text-decoration:none;">Abrir pantalla completa ↗</a>
  </div>
  <iframe src="https://frverao-max.github.io/ventilacion-mecanica-lab/pb980/"
          title="PB-980 / Hamilton Beca" style="width:100%;height:88vh;border:0;display:block;" loading="lazy"></iframe>
</div>"""))

# PARTE IX: ESTÉTICA Y GALERÍA
BLOCKS.append(('part', 'parte-9', 'PARTE IX', 'Estética, Dirección de Arte, Identidad Visual y Galería',
               'Evolución visual desde la dirección de arte propia hasta Studio Personalization v3.0 (8 paletas, 6 tipografías, 4 tamaños sin salto de layout y 10 arquitecturas de controles interactivos).'))

BLOCKS.append(('chapter', 'cap-9-1', '9.1 Identidad Visual Consolidada (8 Paletas + 6 Tipografías + 10 Controles)'))
BLOCKS.append(('md', """
### Paletas y Estilos del Estudio (`assets/vm-design-system.css`)
1. **★ Lino & Jade (Defecto):** Fondo `#F3EDE4`, Tarjeta `#FBF8F3`, Jade `#2C7A5B`, Ocre `#C78B28`, Terracota `#CF5637`, tipografía `Fraunces` + `Barlow` + `IBM Plex Mono`.
2. **Pergamino & Jade:** Fondo cálido `#F6EFE0` + textura *Grain*, títulos `Outfit`, formas orgánicas.
3. **Noche Cálida & Menta:** Nocturno cálido `#171612` con acento menta `#48B88C`.
4. **Grafito & Tinta (Cómic SoR4):** Acero grafito `#28303B` con amarillo `#F6C84C`, cian `#54E3E0`, coral `#EF685A` y `Barlow Condensed Italic`.
5. **Grafito Boceto (Claro):** Papel boceto `#ECE5D6` con tinta `#1C1E22` de alto contraste.
6. **UCI Obsidiana · Cobalto Marino · Salvia Clínica:** Paletas hospitalarias de alto contraste integradas en el panel `🎨 Personalizar ▾`.

### Las 10 Arquitecturas de Controles (`assets/vm-controls-engine.js`)
**Barra Táctil Directa** · **Fader Mezcladora** · **Barra LED** · **Dial Braun** · **Arco 180°** · **Rueda Jog** · **Botones Doble Paso** · **Teclado Numérico** · **Chips Rápidos** · **Mix Grafito**.
"""))

BLOCKS.append(('chapter', 'cap-9-2', '9.2 Galería Visual de Referencias de Arte (Imágenes Reales)'))
for fname, cap in GALLERY:
    if os.path.exists(os.path.join(LIBRO_IMG, fname)):
        BLOCKS.append(('image', fname, cap))

# PARTE X: GLOSARIO COMPLETO
BLOCKS.append(('part', 'parte-10', 'PARTE X', 'Glosario Completo de Siglas en Ventilación Mecánica y APRV',
               'Diccionario íntegro de todas las siglas mecánicas, gasométricas, hemodinámicas, de asincronías y de APRV/TCAV™.'))
BLOCKS.append(('chapter', 'cap-10-1', '10.1 Glosario Exhaustivo de Siglas y Términos'))
BLOCKS.append(('md', read_doc_body('docs/13_glosario_siglas.md')))

# PARTE XI: APÉNDICE DE CÓDIGO FUENTE COMPLETO SIN RECORTES
BLOCKS.append(('part', 'parte-11', 'PARTE XI · CÓDIGO FUENTE ÍNTEGRO', f'Los {len(code_entries)} Archivos Completos del Ecosistema ({total_code_lines:,} Líneas Sin Recortes)',
               'Todo el código fuente real de los 7 simuladores clínicos, la Suite Clínica PB-980/Hamilton, el motor de diseño, controles, retroalimentación viva, datasets y el script compilador — 100% íntegro, sin recortes, con botón "Copiar archivo" individual y botón global "Ocultar código" en la barra lateral para lectura o impresión PDF.'))

for idx_c, (rel, lang, desc, src, lcnt) in enumerate(code_entries, 1):
    BLOCKS.append(('fullcode', f'code-{idx_c}', f'11.{idx_c} {rel} ({lcnt:,} líneas)', rel, lang, desc, src, lcnt))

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
    "# LIBRO MAESTRO — VENTILACIÓN MECÁNICA LAB · EDICIÓN 2.0 (Íntegro Sin Recortes)",
    "",
    f"> **Compilado automáticamente:** {datetime.now().strftime('%Y-%m-%d')} · **Repositorio:** `frverao-max/ventilacion-mecanica-lab`",
    f"> **Alcance:** 11 Partes · 18 documentos técnicos · 82 corridas empíricas CSV · 7 simuladores clínicos + Suite Clínica PB-980/Hamilton · {len(code_entries)} archivos completos de código fuente ({total_code_lines:,} líneas sin recortes).",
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
            is_code_part = (pid == 'parte-11')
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
          <span>📘 Libro Maestro VM v2.0</span>
          <button class="btn" onclick="toggleTheme()" title="Modo Día / Noche">☾ / ☀</button>
        </div>
        <div class="sb-sub">11 Partes · {len(nav_list)} secciones · {len(code_entries)} archivos completos ({total_code_lines:,} líneas sin recortes)</div>
        <input id="nav-search" class="sb-search" type="search" placeholder="Buscar (APRV, Palv, ASV, IntelliSync+, OSCE, SST)..." />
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
        <div class="stat-card"><div class="stat-num">7 + Suite</div><div class="stat-lbl">Simuladores propios + Consola PB-980/Hamilton</div></div>
        <div class="stat-card"><div class="stat-num">6 + 6</div><div class="stat-lbl">Asincronías en vivo + Casos OSCE</div></div>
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

