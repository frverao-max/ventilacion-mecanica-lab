# Benchmark Frente al Mercado, Studio Personalization v3.0 y Lecciones de Ingeniería

## 1. Evaluación Honesta Frente al Mercado Actual (2026)

Comparativa directa de `ventilacion-mecanica-lab` frente a referentes comerciales y académicos (**xLung**, **Hamilton VenTrainer**, **Medtronic PB-980 e-Learning**, **IngMar ASL 5000 / RespiSim**, **ICU360**, **OpenVent** y **RTMaven**):

| Dimensión | Mercado Gratuito (ICU360 / OpenVent) | Mercado Pago / Marca (xLung / VenTrainer) | `ventilacion-mecanica-lab` (Actual) |
| --- | --- | --- | --- |
| **Acoplamiento fisiológico automático (PEEP → ↓Shunt → Umbral → ↑Vd/Vt + ↓DO₂)** | Baja / estática | Media (xLung exige truco manual del docente) | **Muy alta (líder docente)** |
| **Enseñanza visual de APRV / TCAV (`Paw` vs `Palv`, regla fija, West `Pa/PA/Pv`)** | Muy básica o nula | Básica | **Única en su categoría en español** |
| **Consola clínica (Pausas Insp/Esp, Alarmas, SST, ASV Otis+Mead, `IntelliSync+`)** | Baja | **Muy alta (VenTrainer firmware real)** | **Alta (réplica funcional *clean-room* completa)** |
| **6 Asincronías inyectables en vivo (`Pmus`)** | Baja | **Alta (xLung / ASL 5000)** | **Alta (inyectables en 1 clic en los 5 simuladores)** |
| **Casos clínicos evolutivos con puntaje OSCE** | Baja | Media-Alta | **Alta (6 casos con reloj evolutivo y rúbrica 0–100)** |
| **Accesibilidad web en español + personalización visual** | Media (inglés) | Baja (licencia/instalación) | **Muy alta (web 0-instalación, 8 paletas, 10 controles)** |

### Dónde todavía conviene ser transparentes sobre los límites
1. **Réplica funcional vs firmware de fábrica:** para entrenar exactamente en qué submenú del equipo físico se configura un parámetro propietario del hardware, el software oficial del fabricante (ej. VenTrainer) sigue siendo el complemento natural.
2. **Motor monocompartimental / 3 zonas vs pulmón multicompartimental 50-unidades:** nuestro modelo prioriza transparencia y predictibilidad docente (el becado puede comprobar cada número en pizarra); no sustituye simuladores de investigación CFD/50 compartimentos ni constituye un dispositivo médico.
3. **Siguiente paso estratégico natural:** construir un **Portal Maestro único (Hub)** que unifique las puertas de entrada (*Convencional Beca · APRV Paso a Paso · Cabina APRV Beca · Atlas Fisiopatológico · Libro Maestro*) para integrarlo directamente en tu página web.

---

## 2. Studio Personalization v3.0 (`assets/vm-design-system.css` + `vm-controls-engine.js`)

Evolucionamos el sistema visual desde 5 presets iniciales hacia un **Estudio de Personalización completo** disponible en todos los simuladores mediante el botón discreto `🎨 Personalizar ▾`:

- **8 Paletas de Color:** *Lino & Jade*, *Pergamino & Jade*, *Noche Cálida & Menta*, *Grafito & Tinta (Cómic SoR4)*, *Grafito Boceto*, *UCI Obsidiana*, *Cobalto Marino* y *Salvia Clínica*.
- **6 Parejas Tipográficas:** *Editorial (Fraunces + Barlow)*, *Técnica (Outfit + Jakarta)*, *Cómic (Barlow Condensed)*, *Clínica Limpia (Inter)*, *Clásica (Newsreader)* y *Monoespaciada (IBM Plex)*.
- **4 Tamaños de Letra sin Deformar el Layout (`A− / A / A+ / A++`):** cambian la escala tipográfica interna respetando contenedores fijos y evitando que la pantalla "baile" o se corran los gráficos.
- **10 Arquitecturas de Controles Interactivos:** *Barra Táctil Directa*, *Fader Mezcladora*, *Barra LED Segmentada*, *Dial Braun*, *Arco 180°*, *Rueda Jog*, *Botones Doble Paso*, *Teclado Numérico*, *Chips Rápidos* y *Mix Grafito*.

---

## 3. Lecciones Críticas de Ingeniería Aprendidas en Producción

1. **Estabilidad de layout `0 px` es innegociable en simuladores médicos:**
   - Aprendimos que un *badge* que hace *wrap* de 1 a 2 líneas, un efecto `scale(1.018)` sobre un canvas de 659 px o una barra de cambios que aparece/desaparece en el flujo del documento empujan el osciloscopio `+24 px` y marean al usuario.
   - **Regla adoptada:** alturas reservadas fijas con *scroll* interno, realces por color/borde (`5,0 s` sin `transform: scale` en contenedores grandes), y paneles auxiliares (Bezel, Alarmas, Dock de Asincronías, HUD OSCE) como capas `position: fixed` calibradas para dejar 100% libre el osciloscopio (`333 px` de holgura confirmada).
2. **Descartar popovers al interactuar con perillas:**
   - Un tooltip flotante (`#hover-popover`) que permanece abierto al arrastrar un slider tapa los valores vecinos; auto-ocultarlo en `pointerdown`/`input` eliminó el bloqueo táctil y de mouse.
3. **Verificación obligatoria en navegador vivo antes de cada publicación:**
   - Ningún cambio visual o físico se sube a GitHub Pages sin antes correr validación de sintaxis JS en Node.js + pruebas reales en navegador (`1360×800`) verificando `0` errores de consola, `0 px` de desplazamiento de layout e inspección visual directa de las capturas finales (esto nos permitió detectar y corregir al instante tanto la sobreposición del dock de asincronías sobre el osciloscopio como el ancho constante de la franja `T baja`).
4. **Arquitectura desacoplada en `assets/`:**
   - Extraer diseño (`vm-design-system.css`), controles (`vm-controls-engine.js`), feedback en vivo (`vm-live-feedback.js`) y Suite Clínica (`vm-clinical-suite.js`) permitió desplegar 6 asincronías, `IntelliSync+`, pausas físicas, ASV, SST, alarmas y casos OSCE simultáneamente en 5 simuladores manteniendo cada archivo limpio y mantenible.
