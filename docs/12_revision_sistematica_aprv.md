# 12. Revisión Sistemática y Análisis Crítico del Modo APRV (*Airway Pressure Release Ventilation*)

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
