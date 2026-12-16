# 08. Manual Maestro de Combinaciones, Fisiología y Respuestas Clínicas en Ventilación Mecánica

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
