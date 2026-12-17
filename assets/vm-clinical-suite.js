/* ==========================================================================
   VENTILACION MECANICA LAB — CLINICAL SUITE ENGINE v1.0
   Clean-room functional simulation of PB-980 / Hamilton C6 clinical workflows:
   - Physical Bezel Keys: Pausa Insp (Pplat/ΔP/Cstat/Rstat), Pausa Esp (Auto-PEEP), O2 100%
   - 6 Live Injectable Asynchronies + Pmus Effort + IntelliSync+ Waveform Analysis
   - Adaptive Support Ventilation (ASV — Otis 1950 + Mead ASV 1.1 + Live Safety Window)
   - Configurable Real Ventilator Alarms + Log + Optional Audio + Silence 2m
   - Interactive PB-980 SST / Hamilton Pre-Use Calibration with Fault Injection
   - 6 Timed Guided Clinical Cases (OSCE) with Real-Time Evolution & 0-100 Scoring
   ========================================================================== */
(function () {
  'use strict';

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const fmt = (v, d = 1) => Number(v).toFixed(d).replace('.', ',');

  // --------------------------------------------------------------------------
  // 1) ASYNCHRONY DEFINITIONS (6 Classic ICU Asynchronies + Normal)
  // --------------------------------------------------------------------------
  const ASYNC_DEFS = {
    none: {
      id: 'none',
      label: 'Sincrónico',
      short: 'Normal',
      baseAI: 1.5,
      isyncFix: 1.0,
      isyncNote: 'Sincronía fisiológica paciente-ventilador.',
      sig: 'Curvas de Presión y Flujo limpias sin deformación por esfuerzo desfasado.',
      fix: 'Mantener ventilación protectora (Vt 6 mL/kg, ΔP < 15 cmH₂O).'
    },
    double_trigger: {
      id: 'double_trigger',
      label: 'Doble gatillo',
      short: 'Doble gatillo',
      baseAI: 28,
      isyncFix: 0.78,
      isyncNote: 'IntelliSync+ detecta esfuerzo sostenido y alarga Ti para acoplar Ti_vent ≈ Ti_neural (AI baja drásticamente).',
      sig: 'Dos ciclos apilados sin espirar entre ambos (breath stacking): Vt acumulado ≈ 1,7× y pico de Paw.',
      fix: 'Subir Ti / Vt (o pasar de VCV a PCV/PSV), ajustar % ciclado y evaluar analgesia/drive.'
    },
    flow_starvation: {
      id: 'flow_starvation',
      label: 'Flujo insuficiente',
      short: 'Flujo insuf.',
      baseAI: 24,
      isyncFix: 0.25,
      isyncNote: '⚠ IntelliSync+ detecta la concavidad (scooping), pero en VCV con flujo fijo NO basta solo: debes subir Flujo o pasar a PCV/PSV.',
      sig: 'Concavidad / excavación ("scooping") en la rampa ascendente de Presión (Paw) con Pmus muy negativo.',
      fix: 'Aumentar Flujo inspiratorio (≥ 60–80 L/min), usar flujo desacelerado o cambiar a PCV/PSV.'
    },
    premature_cycling: {
      id: 'premature_cycling',
      label: 'Ciclado prematuro',
      short: 'Ciclado prem.',
      baseAI: 21,
      isyncFix: 0.82,
      isyncNote: 'IntelliSync+ analiza la inflexión teleinspiratoria y retrasa el ciclado hasta el fin real de Pmus.',
      sig: 'El ventilador corta inspiración antes del fin de Pmus → muesca positiva hacia cero al inicio del flujo espiratorio.',
      fix: 'Aumentar Ti o bajar el umbral de ciclado espiratorio (ej. ESENS de 40% a 15–20%).'
    },
    delayed_cycling: {
      id: 'delayed_cycling',
      label: 'Ciclado tardío',
      short: 'Ciclado tard.',
      baseAI: 19,
      isyncFix: 0.84,
      isyncNote: 'IntelliSync+ detecta caída pasiva / inicio espiratorio del paciente y cicla anticipadamente.',
      sig: 'Espiga teleinspiratoria en Paw ("gancho" al final de inspiración) cuando el paciente intenta espirar contra presión.',
      fix: 'Acortar Ti o subir el umbral de ciclado espiratorio (ej. ESENS de 15% a 40–50%, típico en EPOC).'
    },
    ineffective_effort: {
      id: 'ineffective_effort',
      label: 'Esfuerzo inefectivo',
      short: 'Esf. inefect.',
      baseAI: 31,
      isyncFix: 0.85,
      isyncNote: 'IntelliSync+ detecta el cambio de pendiente en flujo espiratorio (retardo ~75 ms vs 210 ms) y gatilla el esfuerzo fallido.',
      sig: 'Durante espiración: deflexión negativa en Paw + muesca positiva en flujo espiratorio sin lograr abrir válvula.',
      fix: 'Reducir Auto-PEEP (bajar FR / alargar Te / broncodilatar), sensibilizar trigger o titular PEEP externa (~80% PEEPi).'
    },
    reverse_trigger: {
      id: 'reverse_trigger',
      label: 'Disparo reverso',
      short: 'Disp. reverso',
      baseAI: 26,
      isyncFix: 0.22,
      isyncNote: '⚠ IntelliSync+ alerta arrastre reflejo (entrainment), pero requiere reducir sobre-sedación o bajar FR mandatoria.',
      sig: 'Ciclo mandatorio pasivo seguido (desfase 0,4–0,7 s) por contracción diafragmática refleja tardía que hunde Paw/flujo y puede apilar otro ciclo.',
      fix: 'Disminuir profundidad de sedación, bajar FR mandatoria para permitir drive espontáneo o usar BNM si SDRA grave.'
    }
  };

  // --------------------------------------------------------------------------
  // 2) GUIDED CLINICAL CASES (OSCE WITH REAL-TIME EVOLUTION & SCORING)
  // --------------------------------------------------------------------------
  const CLINICAL_CASES = [
    {
      id: 'rodrigo_sdra',
      family: 'conv',
      badge: 'CONVENCIONAL · BECA UCI',
      title: 'Caso 1 · Neumonía Multifocal SDRA (Caso Rodrigo)',
      durationSec: 240,
      vignette: 'Varón 58a, neumonía bilateral recién intubado. SpO₂ 80%, Shunt 75%, C 28 mL/cmH₂O, PEEP 5. Recluta el pulmón subiendo PEEP sin cruzar el umbral de sobredistensión ni desplomar el gasto cardíaco.',
      setup: {
        mode: 'VC', peep: 5, fio2: 60, vt: 440, rr: 18, flow: 55,
        shunt: 75, cst: 28, raw: 10, thresh: 18, pmus: 0,
        asyncType: 'none', asyncPmus: 8, isync: false
      },
      goals: [
        { id: 'spo2', label: 'SpO₂ ≥ 92%', check: m => m.spo2 >= 92 },
        { id: 'dp', label: 'ΔP ≤ 15 cmH₂O', check: m => m.dp <= 15.5 },
        { id: 'pplat', label: 'Pmes ≤ 30 cmH₂O', check: m => m.pplat <= 30.5 },
        { id: 'over', label: 'Sin sobredistensión', check: m => (m.overdistCm || 0) <= 1.2 },
        { id: 'hold', label: 'Medir Pausa Insp', check: (m, cs) => cs.holdInspDone }
      ],
      debrief: 'En neumonía multifocal con shunt alto, titular PEEP recluta alvéolos y mejora SpO₂ automáticamente hasta el umbral de sobredistensión (~16–18 cmH₂O). Pasado ese punto colapsan capilares perialveolares, sube Vd/Vt y cae el DO₂. La Pausa Inspiratoria confirma ΔP y Pmeseta reales.'
    },
    {
      id: 'epoc_autopeep',
      family: 'conv',
      badge: 'OBSTRUCTIVO · ASINCRONÍA',
      title: 'Caso 2 · EPOC Exacerbado con Auto-PEEP y Esfuerzo Inefectivo',
      durationSec: 240,
      vignette: 'Paciente 69a con EPOC grave (Raw 24, FR 26 rpm). Presenta atrapamiento aéreo (Auto-PEEP), hipotensión por compresión venosa y múltiples esfuerzos inefectivos en espiración.',
      setup: {
        mode: 'VC', peep: 4, fio2: 45, vt: 480, rr: 26, flow: 45,
        shunt: 18, cst: 65, raw: 24, thresh: 16, pmus: 9,
        asyncType: 'ineffective_effort', asyncPmus: 11, isync: false
      },
      goals: [
        { id: 'ipeep', label: 'Auto-PEEP ≤ 3,5', check: m => m.autoPeep <= 3.5 },
        { id: 'ai', label: 'Sincronía (AI < 10%)', check: (m, cs) => cs.aiPct < 10 },
        { id: 'spo2', label: 'SpO₂ ≥ 90%', check: m => m.spo2 >= 90 },
        { id: 'holdE', label: 'Medir Pausa Esp', check: (m, cs) => cs.holdExpDone }
      ],
      debrief: 'En el obstructivo severo (τ largo), bajar FR y subir flujo inspiratorio alargan el tiempo espiratorio (Te), vaciando la Auto-PEEP. La Pausa Espiratoria cuantifica la PEEPi oculta, y activar IntelliSync+ o bajar Auto-PEEP resuelve los esfuerzos inefectivos.'
    },
    {
      id: 'sepsis_flow_double',
      family: 'conv',
      badge: 'ASINCRONÍA MAYOR · VCV',
      title: 'Caso 3 · Shock Séptico: Flujo Insuficiente + Doble Gatillo',
      durationSec: 210,
      vignette: 'Paciente 44a con acidosis metabólica séptica y drive intenso (Pmus 15 cmH₂O). En VCV con flujo bajo hace "scooping" marcado y doble gatillo apilado (AI > 25%, riesgo de volutrauma).',
      setup: {
        mode: 'VC', peep: 8, fio2: 50, vt: 420, rr: 20, flow: 35,
        shunt: 30, cst: 42, raw: 11, thresh: 18, pmus: 14,
        asyncType: 'double_trigger', asyncPmus: 15, isync: false
      },
      goals: [
        { id: 'ai', label: 'AI < 10%', check: (m, cs) => cs.aiPct < 10 },
        { id: 'flow', label: 'Flujo ≥ 60 o PCV/IS+', check: (m, cs) => (m.flowSet >= 60 || m.mode === 'PC' || m.mode === 'PCV' || cs.isync) },
        { id: 'pplat', label: 'Pmes ≤ 30 cmH₂O', check: m => m.pplat <= 30.5 },
        { id: 'spo2', label: 'SpO₂ ≥ 92%', check: m => m.spo2 >= 92 }
      ],
      debrief: 'El doble gatillo ocurre cuando Ti_neural supera Ti_ventilador (Vt/Flujo rígido). Acoplar Ti/flujo, usar un modo limitado por presión o activar IntelliSync+ elimina el breath stacking y evita duplicar el volumen corriente.'
    },
    {
      id: 'reverse_trigger_ards',
      family: 'conv',
      badge: 'UCI AVANZADA · ENTRAINMENT',
      title: 'Caso 4 · SDRA Sedado con Disparo Reverso (Reverse Triggering)',
      durationSec: 210,
      vignette: 'Paciente con SDRA moderado profundamente sedado en modo controlado. El diafragma se contrae de forma refleja tras cada insuflación pasiva, falseando Pmeseta y generando lesión oculta.',
      setup: {
        mode: 'VC', peep: 10, fio2: 55, vt: 420, rr: 20, flow: 55,
        shunt: 45, cst: 34, raw: 10, thresh: 18, pmus: 12,
        asyncType: 'reverse_trigger', asyncPmus: 13, isync: false
      },
      goals: [
        { id: 'rr', label: 'Ajustar FR ≤ 16 o Sincrónico', check: (m, cs) => m.rr <= 16 || cs.asyncType === 'none' },
        { id: 'spo2', label: 'SpO₂ ≥ 92%', check: m => m.spo2 >= 92 },
        { id: 'dp', label: 'ΔP ≤ 15 cmH₂O', check: m => m.dp <= 15.5 },
        { id: 'hold', label: 'Pausa Insp válida', check: (m, cs) => cs.holdInspDone }
      ],
      debrief: 'El disparo reverso (Akoumianaki 2013) NO se corrige solo con IntelliSync+: aparece por arrastre mecánico bajo sedación profunda. Bajar la frecuencia mandatoria (o aligerar sedación para recuperar esfuerzo espontáneo real, o BNM en SDRA severo) rompe el entrainment.'
    },
    {
      id: 'aprv_tlow_collapse',
      family: 'aprv',
      badge: 'APRV · TCAV RESCATE',
      title: 'Caso 5 · SDRA Severo en APRV con T baja Largo y Colapso (◯→·→◯)',
      durationSec: 240,
      vignette: 'Paciente con SDRA severo pasado a APRV, pero programaron T baja = 1,35 s: el flujo espiratorio cae a 0%, Palv se desploma y el alvéolo colapsa en cada liberación (atelectrauma masivo + hipoxemia).',
      setup: {
        phigh: 24, thigh: 4.5, plow: 0, tlow: 1.35, fio2: 75,
        shunt: 75, cst: 28, raw: 10, thresh: 28,
        asyncType: 'none', asyncPmus: 6, isync: false
      },
      goals: [
        { id: 'cut', label: 'Corte Flujo 50–80%', check: m => (m.cutPct || 0) >= 48 && (m.cutPct || 0) <= 84 },
        { id: 'spo2', label: 'SpO₂ ≥ 92%', check: m => m.spo2 >= 92 },
        { id: 'paco2', label: 'PaCO₂ ≤ 52 mmHg', check: m => m.paco2 <= 52 },
        { id: 'over', label: 'Sin sobredistensión', check: m => (m.overdistCm || 0) <= 2.5 }
      ],
      debrief: 'En APRV/TCAV, T baja determina cuánto tiempo permites actuar al retroceso elástico. Acortar T baja al corte ~50–75% del PEF retiene Palv positiva (◯→○→◯ abierto sin colapsar) y resuelve la hipoxemia sin elevar P alta a rangos de sobredistensión.'
    },
    {
      id: 'asv_otis_postop',
      family: 'conv',
      badge: 'HAMILTON · ASV OTIS',
      title: 'Caso 6 · Optimización Protectora con ASV (Ecuación de Otis)',
      durationSec: 180,
      vignette: 'Paciente postoperatorio torácico con baja distensibilidad (C 38) programado inicialmente con Vt alto (620 mL, ΔP peligrosa). Usa el modo ASV (Otis + Mead) para hallar el punto de mínimo trabajo y proteger el pulmón.',
      setup: {
        mode: 'VC', peep: 6, fio2: 45, vt: 620, rr: 12, flow: 55,
        shunt: 20, cst: 38, raw: 10, thresh: 18, pmus: 5,
        asyncType: 'none', asyncPmus: 6, isync: false
      },
      goals: [
        { id: 'asv', label: 'Aplicar ASV (Otis)', check: (m, cs) => cs.asvApplied },
        { id: 'dp', label: 'ΔP ≤ 14 cmH₂O', check: m => m.dp <= 14.5 },
        { id: 'spo2', label: 'SpO₂ ≥ 94%', check: m => m.spo2 >= 94 },
        { id: 'hold', label: 'Confirmar Pausa Insp', check: (m, cs) => cs.holdInspDone }
      ],
      debrief: 'La ecuación de Otis + Mead (ASV 1.1) combina la constante de tiempo RCe = R×C y el espacio muerto para elegir un Vt menor y FR adecuada en pulmones rígidos, reduciendo automáticamente la Driving Pressure (ΔP) dentro de la ventana de seguridad.'
    }
  ];

  // --------------------------------------------------------------------------
  // 3) CORE SINGLETON STATE
  // --------------------------------------------------------------------------
  const S = {
    adapter: null,
    initialized: false,
    // Asynchrony & IntelliSync+
    asyncType: 'none',
    asyncPmus: 12,
    isync: false,
    showPmusOverlay: true,
    aiPct: 1.5,
    triggerDelayMs: 95,
    // Physical Maneuvers
    o2BoostSec: 0,
    prevFio2: null,
    holdToastTimer: null,
    // Alarms (PB-980 / Hamilton defaults)
    alarms: {
      ppeakMax: 38,
      veMin: 4.0,
      veMax: 15.0,
      rrMax: 32,
      vtMin: 240,
      vtMax: 720,
      spo2Min: 90,
      etco2Max: 52,
      soundOn: false,
      silenceSec: 0,
      active: [],
      log: []
    },
    // ASV Otis + Mead
    asv: {
      pbw: 70,
      minVolPct: 100,
      pMax: 30,
      autoLoop: false,
      applied: false,
      lastCalc: null
    },
    // SST / Pre-use check
    sst: {
      running: false,
      injectFault: false,
      steps: [
        { id: 'leak', name: '1. Prueba de fugas / estanqueidad circuito', status: 'wait', val: 'Pendiente (< 200 mL/min)' },
        { id: 'comp', name: '2. Compliance compresible del corrugado', status: 'wait', val: 'Pendiente (1,0–2,5 mL/cmH₂O)' },
        { id: 'res',  name: '3. Resistencia rama insp/esp + filtro HME', status: 'wait', val: 'Pendiente (< 5 cmH₂O/L/s)' },
        { id: 'flow', name: '4. Calibración sensor de flujo proximal (cero/span)', status: 'wait', val: 'Pendiente (0,0 L/min)' },
        { id: 'o2',   name: '5. Calibración celda O₂ (21% → 100%) y válvula esp.', status: 'wait', val: 'Pendiente (±2%)' }
      ]
    },
    // OSCE Guided Case
    osce: {
      activeCase: null,
      speed: 1,
      elapsedSec: 0,
      stability: 80,
      lactate: 2.2,
      stableStreakSec: 0,
      holdInspDone: false,
      holdExpDone: false,
      log: [],
      finishedResult: null
    },
    activeTab: 'asv',
    modalOpen: false,
    asyncDockOpen: false
  };

  let audioCtx = null;
  function beepAlarm(high) {
    if (S.alarms.silenceSec > 0) return;
    if (window.VMAudioEngine && window.VMAudioEngine.config.enabled) {
      window.VMAudioEngine.playIECAlarm(high ? 'high' : 'med');
      return;
    }
    if (!S.alarms.soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = high ? 880 : 620;
      gain.gain.value = 0.035;
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.14);
    } catch (_) {}
  }

  // --------------------------------------------------------------------------
  // 4) REAL-TIME WAVEFORM ASYNCHRONY & PMUS ENGINE
  // --------------------------------------------------------------------------
  function computeAsynchronyMetrics() {
    const def = ASYNC_DEFS[S.asyncType] || ASYNC_DEFS.none;
    const intensity = clamp(S.asyncPmus / 12, 0.35, 1.8);
    let ai = def.id === 'none' ? 1.5 : def.baseAI * intensity;
    let td = def.id === 'none' ? 95 : (def.id === 'ineffective_effort' ? 245 : 175);
    if (S.isync && def.id !== 'none') {
      ai = Math.max(2.4, ai * (1 - def.isyncFix));
      td = Math.round(td * 0.42);
    }
    S.aiPct = Math.round(ai * 10) / 10;
    S.triggerDelayMs = Math.round(td);
  }

  /**
   * Modifies a single live sample { paw, palv, flow (L/min), vol (mL), pmus (signed <=0), peep }
   * given phase timing { breathT, ti, te, tCycle, mode, isAprv }
   */
  function modifySample(sample, ctx) {
    const type = S.asyncType;
    if (!type || type === 'none') return sample;

    const def = ASYNC_DEFS[type];
    const effFactor = S.isync ? (1 - def.isyncFix) : 1.0;
    const A = S.asyncPmus * effFactor;
    if (A < 0.4) return sample;

    const t = ctx.breathT || 0;
    const ti = Math.max(0.25, ctx.ti || 1.0);
    const te = Math.max(0.30, ctx.te || 2.0);
    const uInsp = clamp(t / ti, 0, 1);
    const tExp = Math.max(0, t - ti);
    const uExp = clamp(tExp / te, 0, 1);
    const inInsp = t < ti;

    let dPaw = 0, dFlow = 0, dVol = 0, extraPmus = 0;

    if (type === 'double_trigger') {
      // Sustained Pmus beyond ventilator Ti triggers a second stacked breath in early expiration!
      const tNeural = ti * 1.65;
      if (t < tNeural) {
        extraPmus = A * Math.sin(Math.PI * clamp(t / tNeural, 0, 1));
      }
      if (!inInsp && tExp >= 0.08 && tExp < Math.min(te * 0.72, ti * 0.75)) {
        const u2 = (tExp - 0.08) / Math.max(0.22, Math.min(te * 0.72, ti * 0.75) - 0.08);
        const env = Math.sin(Math.PI * clamp(u2, 0, 1));
        dPaw += (8 + A * 0.95) * env;
        dFlow += (32 + A * 2.4) * Math.sin(Math.PI * clamp(u2, 0, 1)) - Math.min(0, sample.flow) * env * 0.95;
        dVol += (190 + A * 14) * Math.pow(Math.sin(Math.PI * 0.5 * clamp(u2, 0, 1)), 0.85);
      } else if (!inInsp && tExp >= Math.min(te * 0.72, ti * 0.75)) {
        const tail = Math.exp(-(tExp - Math.min(te * 0.72, ti * 0.75)) / 0.35);
        dVol += (160 + A * 10) * tail;
      }
    } else if (type === 'flow_starvation') {
      // Classic concave "scooping" into rising Paw during inspiration!
      if (inInsp) {
        const bell = Math.pow(Math.sin(Math.PI * uInsp), 1.35);
        extraPmus = A * 1.15 * bell;
        dPaw -= A * 0.88 * bell;
        dFlow += A * 0.35 * bell; // patient desperately pulls slightly more flow
      }
    } else if (type === 'premature_cycling') {
      // Ventilator cycles early while Pmus continues into first 35% of expiration
      const tNeural = ti * 1.38;
      if (t < tNeural) {
        extraPmus = A * Math.sin(Math.PI * clamp(t / tNeural, 0, 1));
      }
      if (!inInsp && tExp < Math.min(te * 0.45, 0.42)) {
        const uN = tExp / Math.min(te * 0.45, 0.42);
        const notch = Math.sin(Math.PI * uN);
        // Upward bite on negative expiratory flow + slight Paw dip
        dFlow += (22 + A * 2.1) * notch;
        dPaw -= Math.min(3.5, A * 0.24) * notch;
        dVol += (45 + A * 3.5) * notch;
      }
    } else if (type === 'delayed_cycling') {
      // Pmus ends at 58% of Ti -> patient relaxes/exhales against remaining inspiratory pressure -> terminal Paw hook!
      if (inInsp) {
        if (uInsp < 0.58) {
          extraPmus = A * 0.75 * Math.sin(Math.PI * (uInsp / 0.58));
        } else {
          const uLate = (uInsp - 0.58) / 0.42;
          const spike = Math.pow(uLate, 1.5);
          dPaw += (4.5 + A * 0.55) * spike;
          dFlow -= (16 + A * 1.3) * spike;
        }
      }
    } else if (type === 'ineffective_effort') {
      // Unrewarded inspiratory effort mid-expiration (classic with Auto-PEEP)
      if (!inInsp && uExp > 0.28 && uExp < 0.68) {
        const uEff = (uExp - 0.28) / 0.40;
        const bump = Math.sin(Math.PI * uEff);
        extraPmus = A * 0.95 * bump;
        dPaw -= Math.min(4.2, 1.2 + A * 0.22) * bump;
        // Positive deflection on expiratory flow curve without triggering
        dFlow += (16 + A * 1.8) * bump;
      }
    } else if (type === 'reverse_trigger') {
      // Mandatory breath starts passively (Pmus = 0), then entrained diaphragm contracts late in inspiration -> early exp!
      const tStart = ti * 0.55;
      const tDur = Math.min(0.75, ti * 0.75 + 0.22);
      if (t >= tStart && t <= tStart + tDur) {
        const uRev = (t - tStart) / tDur;
        const bump = Math.sin(Math.PI * uRev);
        extraPmus = A * 1.05 * bump;
        if (inInsp) {
          dPaw -= A * 0.52 * bump;
          dFlow += A * 1.4 * bump;
        } else {
          // Pulls flow back toward positive in early expiration (and partial breath stacking if strong)
          dFlow += (20 + A * 2.2) * bump;
          dPaw -= A * 0.25 * bump;
          dVol += (60 + A * 6) * bump;
        }
      }
    }

    sample.paw = Math.max(0, (sample.paw || 0) + dPaw);
    sample.flow = (sample.flow || 0) + dFlow;
    sample.vol = Math.max(0, (sample.vol || 0) + dVol);
    if (extraPmus > 0) {
      const existing = Math.abs(sample.pmus || 0);
      sample.pmus = -Math.max(existing, extraPmus);
    }
    return sample;
  }

  // Draws crisp non-overlapping status tag inside top-right of waveform canvas if asynchrony or IS+ active
  function drawAsynchronyOverlay(ctx, w, h) {
    if (!ctx) return;
    if (S.asyncType === 'none' && !S.isync) return;
    const def = ASYNC_DEFS[S.asyncType] || ASYNC_DEFS.none;
    const label = S.isync
      ? (S.asyncType === 'none'
          ? '✓ IntelliSync+ ACTIVO · AI 1,5%'
          : `IntelliSync+ · ${def.short} → AI ${fmt(S.aiPct, 1)}%`)
      : `⚡ ${def.label.toUpperCase()} · AI ${fmt(S.aiPct, 0)}% · Pmus ${S.asyncPmus}`;

    ctx.save();
    ctx.font = '700 10px "IBM Plex Mono", ui-monospace, monospace';
    const tw = ctx.measureText(label).width + 14;
    const x = Math.max(46, w - tw - 10);
    const y = 6;
    ctx.fillStyle = (S.isync && S.aiPct < 10) ? 'rgba(13, 148, 136, 0.90)' : 'rgba(190, 18, 60, 0.90)';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, tw, 18, 5);
    else ctx.rect(x, y, tw, 18);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + 7, y + 9.5);
    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // 5) HAMILTON ASV ENGINE (OTIS 1950 + MEAD ASV 1.1 + SAFETY BOUNDARIES)
  // --------------------------------------------------------------------------
  function solveASV(C_mL, R, peep) {
    const pbw = clamp(S.asv.pbw, 35, 130);
    const minVolPct = clamp(S.asv.minVolPct, 40, 300);
    const pMax = clamp(S.asv.pMax, 20, 42);
    const C_L = Math.max(0.015, (C_mL || 40) / 1000.0);
    const R_val = Math.max(4, R || 10);
    const RCe = R_val * C_L; // expiratory time constant (s)

    const vdL = (2.2 * pbw) / 1000.0; // anatomical dead space (2.2 mL/kg)
    const mvTargetL = 0.1 * pbw * (minVolPct / 100.0); // 100% = 100 mL/kg/min
    const vaTargetL = Math.max(1.5, mvTargetL - 15 * vdL); // alveolar ventilation estimate

    // Otis (1950) minimum work of breathing frequency (breaths/min)
    const a = (2 * Math.PI * Math.PI) / 60.0; // ~0.329
    const disc = 1 + 2 * a * RCe * (vaTargetL / Math.max(0.05, vdL));
    const fOtis = (Math.sqrt(Math.max(1, disc)) - 1) / Math.max(0.04, a * RCe);

    // Mead (1960) minimum average force (ASV 1.1 blends Otis & Mead to avoid excessive Vt in ARDS!)
    const fMead = fOtis * 1.18 + (C_mL < 40 ? 3.0 : 0.8);
    let fOpt = 0.55 * fOtis + 0.45 * fMead;

    // Official ASV Safety Boundaries:
    const fMin = 5;
    // Anti-auto-PEEP boundary: allow at least 3*RCe for expiration + ~1.0s Ti
    const fMaxAutoPeep = Math.max(10, Math.min(35, 60.0 / (3.0 * RCe + 0.9)));
    const vtMinMl = Math.round(4.4 * pbw);
    const vtMaxVolMl = Math.round(12.0 * pbw);
    const vtMaxPressMl = Math.round(Math.max(240, (pMax - (peep || 5)) * C_mL));
    const vtUpperMl = Math.min(vtMaxVolMl, vtMaxPressMl);

    fOpt = clamp(fOpt, fMin, fMaxAutoPeep);
    let vtOptMl = (mvTargetL * 1000.0) / fOpt;

    if (vtOptMl > vtUpperMl) {
      vtOptMl = vtUpperMl;
      fOpt = clamp((mvTargetL * 1000.0) / vtOptMl, fMin, fMaxAutoPeep);
    } else if (vtOptMl < vtMinMl) {
      vtOptMl = vtMinMl;
      fOpt = clamp((mvTargetL * 1000.0) / vtOptMl, fMin, fMaxAutoPeep);
    }

    const dpEst = (vtOptMl / 1000.0) / C_L;
    const pInspEst = (peep || 5) + dpEst;
    const lungClass = R_val >= 18 ? 'Obstructivo (EPOC/Asma)' : (C_mL <= 40 ? 'Restrictivo (SDRA)' : 'Pulmón Normal');

    S.asv.lastCalc = {
      pbw, minVolPct, pMax, C_mL, R_val, RCe,
      mvTargetL, fOtis, fOpt: Math.round(fOpt), vtOptMl: Math.round(vtOptMl),
      vtPerKg: vtOptMl / pbw, dpEst, pInspEst,
      fMin, fMaxAutoPeep, vtMinMl, vtUpperMl, lungClass
    };
    return S.asv.lastCalc;
  }

  function drawASVCanvas(calc, currentMetrics) {
    const cv = document.getElementById('vcs-asv-canvas');
    if (!cv || !calc) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = cv.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width || 440));
    const h = Math.max(190, Math.round(rect.height || 230));
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isLight = document.documentElement.classList.contains('light');
    ctx.fillStyle = isLight ? '#f8fafc' : '#070b12';
    ctx.fillRect(0, 0, w, h);

    const padL = 48, padR = 16, padT = 18, padB = 30;
    const pw = w - padL - padR, ph = h - padT - padB;
    const fMaxAxis = 40, vtMaxAxis = 1000;
    const mapX = f => padL + (clamp(f, 0, fMaxAxis) / fMaxAxis) * pw;
    const mapY = v => padT + ph - (clamp(v, 0, vtMaxAxis) / vtMaxAxis) * ph;

    // Grid
    ctx.strokeStyle = isLight ? 'rgba(15,23,42,0.10)' : 'rgba(148,163,184,0.14)';
    ctx.lineWidth = 1;
    ctx.font = '10px "IBM Plex Mono", monospace';
    ctx.fillStyle = isLight ? '#475569' : '#94a3b8';
    [0, 10, 20, 30, 40].forEach(f => {
      const x = mapX(f);
      ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, padT + ph); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(f, x, padT + ph + 5);
    });
    [0, 250, 500, 750, 1000].forEach(v => {
      const y = mapY(v);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + pw, y); ctx.stroke();
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(v, padL - 6, y);
    });

    // Axis titles
    ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.fillText('Frecuencia respiratoria FR (rpm)', padL + pw * 0.5, h - 2);
    ctx.save(); ctx.translate(12, padT + ph * 0.5); ctx.rotate(-Math.PI / 2);
    ctx.fillText('Vt (mL)', 0, 0); ctx.restore();

    // Safety Frame Box (Hamilton ASV Green Safety Polygon)
    const sx1 = mapX(calc.fMin), sx2 = mapX(calc.fMaxAutoPeep);
    const sy1 = mapY(calc.vtUpperMl), sy2 = mapY(calc.vtMinMl);
    ctx.fillStyle = 'rgba(52, 211, 153, 0.13)';
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 1.6;
    ctx.fillRect(sx1, sy1, sx2 - sx1, sy2 - sy1);
    ctx.strokeRect(sx1, sy1, sx2 - sx1, sy2 - sy1);

    // Hyperbola MinVol target: Vt = (mvTargetL * 1000) / f
    ctx.beginPath();
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.0;
    let started = false;
    for (let f = 4; f <= 40; f += 0.4) {
      const v = (calc.mvTargetL * 1000.0) / f;
      if (v <= vtMaxAxis && v >= 80) {
        const x = mapX(f), y = mapY(v);
        if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
      }
    }
    ctx.stroke();

    // ASV Target Crosshair (Otis + Mead)
    const tx = mapX(calc.fOpt), ty = mapY(calc.vtOptMl);
    ctx.strokeStyle = '#2dd4bf';
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(tx, padT); ctx.lineTo(tx, padT + ph);
    ctx.moveTo(padL, ty); ctx.lineTo(padL + pw, ty);
    ctx.stroke(); ctx.setLineDash([]);

    ctx.fillStyle = '#2dd4bf';
    ctx.beginPath(); ctx.arc(tx, ty, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.8; ctx.stroke();

    // Current Patient Dot (if available)
    if (currentMetrics && currentMetrics.rr && currentMetrics.vte) {
      const px = mapX(currentMetrics.rr), py = mapY(currentMetrics.vte);
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = isLight ? '#0f172a' : '#f8fafc';
      ctx.font = '700 9.5px "IBM Plex Mono", monospace';
      ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText(`Actual (${Math.round(currentMetrics.rr)}×${Math.round(currentMetrics.vte)})`, Math.min(w - 115, px + 8), Math.max(padT + 14, py - 4));
    }

    // Legend top
    ctx.font = '700 10px "IBM Plex Mono", monospace';
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillStyle = '#2dd4bf';
    ctx.fillText(`● Objetivo ASV: ${calc.fOpt} rpm × ${calc.vtOptMl} mL (${fmt(calc.vtPerKg, 1)} mL/kg)`, padL + 6, 4);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#f59e0b';
    ctx.fillText(`VM ${fmt(calc.mvTargetL, 1)} L/m · RCe ${fmt(calc.RCe, 2)}s`, padL + pw, 4);
  }

  // --------------------------------------------------------------------------
  // 6) ALARMS EVALUATION ENGINE (REAL PB-980 / HAMILTON LIMITS)
  // --------------------------------------------------------------------------
  function evaluateAlarms(m) {
    if (!m) return;
    const al = S.alarms;
    const active = [];
    if (m.ppeak > al.ppeakMax) active.push({ id: 'ppeak', sev: 'high', msg: `PRESIÓN PICO ALTA (${Math.round(m.ppeak)} > ${al.ppeakMax} cmH₂O)` });
    if (m.spo2 < al.spo2Min)   active.push({ id: 'spo2',  sev: 'high', msg: `SpO₂ BAJA (${Math.round(m.spo2)}% < ${al.spo2Min}%)` });
    if (m.ve < al.veMin)       active.push({ id: 'vemin', sev: 'high', msg: `VOLUMEN MINUTO BAJO (${fmt(m.ve, 1)} < ${fmt(al.veMin, 1)} L/min)` });
    if (m.ve > al.veMax)       active.push({ id: 'vemax', sev: 'med',  msg: `VOLUMEN MINUTO ALTO (${fmt(m.ve, 1)} > ${fmt(al.veMax, 1)} L/min)` });
    if (m.rr > al.rrMax)       active.push({ id: 'rrmax', sev: 'med',  msg: `FRECUENCIA ALTA (${Math.round(m.rr)} > ${al.rrMax} rpm)` });
    if (m.vte && m.vte < al.vtMin) active.push({ id: 'vtmin', sev: 'med', msg: `Vt ESPIRADO BAJO (${Math.round(m.vte)} < ${al.vtMin} mL)` });
    if (m.vte && m.vte > al.vtMax) active.push({ id: 'vtmax', sev: 'med', msg: `Vt ESPIRADO ALTO (${Math.round(m.vte)} > ${al.vtMax} mL)` });
    if (m.etco2 && m.etco2 > al.etco2Max) active.push({ id: 'etco2', sev: 'med', msg: `EtCO₂ ALTO (${Math.round(m.etco2)} > ${al.etco2Max} mmHg)` });

    // Log newly triggered alarms
    const prevIds = new Set(al.active.map(x => x.id));
    active.forEach(a => {
      if (!prevIds.has(a.id)) {
        const now = new Date();
        const ts = now.toTimeString().slice(0, 8);
        al.log.unshift({ ts, sev: a.sev, msg: a.msg });
        if (al.log.length > 24) al.log.pop();
        beepAlarm(a.sev === 'high');
      }
    });
    al.active = active;

    // Update floating banner + bezel button
    const banner = document.getElementById('vcs-alarm-banner');
    const btnAl = document.getElementById('vcs-btn-alarms');
    if (btnAl) {
      const hasHigh = active.some(x => x.sev === 'high');
      const hasMed = active.length > 0 && !hasHigh;
      btnAl.dataset.alert = hasHigh ? 'true' : 'false';
      btnAl.dataset.warn = hasMed ? 'true' : 'false';
      const b = btnAl.querySelector('.vcs-badge');
      if (b) b.textContent = active.length ? String(active.length) : 'OK';
    }
    if (banner) {
      if (active.length && al.silenceSec <= 0) {
        const top = active.find(x => x.sev === 'high') || active[0];
        banner.className = 'show ' + (top.sev === 'high' ? 'sev-high' : 'sev-med');
        const txt = banner.querySelector('.vcs-al-txt');
        if (txt) txt.textContent = `🚨 ${top.msg}${active.length > 1 ? ` (+${active.length - 1})` : ''}`;
      } else {
        banner.className = '';
      }
    }
  }

  // --------------------------------------------------------------------------
  // 7) PHYSICAL HOLD MANEUVERS (PB-980 INSP / EXP HOLD)
  // --------------------------------------------------------------------------
  function runHold(type) {
    if (!S.adapter) return;
    if (window.VMAudioEngine) window.VMAudioEngine.playChime('confirm');
    if (type === 'INSP') {
      S.osce.holdInspDone = true;
      if (S.adapter.triggerInspHold) S.adapter.triggerInspHold();
    } else {
      S.osce.holdExpDone = true;
      if (S.adapter.triggerExpHold) S.adapter.triggerExpHold();
    }
    const card = document.getElementById('vcs-hold-card');
    if (!card) return;
    const m = S.adapter.getMetrics ? S.adapter.getMetrics() : {};
    const hasPmus = (S.asyncType !== 'none' && S.asyncPmus >= 6) || (m.pmus && m.pmus >= 6);

    if (type === 'INSP') {
      const ppeak = m.ppeak || 28;
      const pplat = m.pplat || Math.max(10, ppeak - 5);
      const peeptot = (m.peep || 5) + (m.autoPeep || 0);
      const dp = Math.max(1, pplat - peeptot);
      const vte = m.vte || 440;
      const cstat = vte / dp;
      const flowLs = Math.max(0.4, (m.flowSet || 55) / 60.0);
      const rstat = Math.max(2, (ppeak - pplat) / flowLs);

      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="color:var(--vcs-accent);font-size:12.5px;">⏸ PAUSA INSPIRATORIA (Oclusión 2,0 s)</strong>
          <button class="vcs-ghost-btn" style="padding:2px 7px;font-size:11px;" id="vcs-hold-close">✕</button>
        </div>
        <div style="font-size:11px;color:var(--vcs-muted);margin-top:3px;">Flujo = 0 L/min · Mecánica estática oficial PB-980:</div>
        <div class="vcs-hold-grid">
          <div class="vcs-hold-kpi"><div class="lbl">P meseta (Pplat)</div><div class="val" style="color:${pplat > 30 ? 'var(--vcs-red)' : 'var(--vcs-green)'}">${fmt(pplat, 1)} <small>cmH₂O</small></div></div>
          <div class="vcs-hold-kpi"><div class="lbl">Driving Pressure (ΔP)</div><div class="val" style="color:${dp > 15 ? 'var(--vcs-red)' : 'var(--vcs-green)'}">${fmt(dp, 1)} <small>cmH₂O</small></div></div>
          <div class="vcs-hold-kpi"><div class="lbl">C estática (Cstat)</div><div class="val">${fmt(cstat, 0)} <small>mL/cmH₂O</small></div></div>
          <div class="vcs-hold-kpi"><div class="lbl">R vía aérea (Rstat)</div><div class="val">${fmt(rstat, 1)} <small>cmH₂O/L/s</small></div></div>
        </div>
        ${hasPmus ? '<div style="margin-top:7px;padding:6px 8px;border-radius:7px;background:rgba(245,158,11,0.16);border:1px solid var(--vcs-amber);font-size:11px;color:var(--vcs-amber);">⚠ <strong>Advertencia Pmus activo:</strong> el esfuerzo muscular / asincronía puede falsear la meseta real.</div>' : '<div style="margin-top:7px;font-size:11px;color:var(--vcs-green);">✓ Meseta plana estable sin artefacto de esfuerzo muscular.</div>'}
      `;
    } else {
      const peepSet = m.peep || 5;
      const ipeep = m.autoPeep || 0;
      const peeptot = peepSet + ipeep;
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="color:var(--vcs-amber);font-size:12.5px;">⏸ PAUSA ESPIRATORIA (Oclusión 2,0 s)</strong>
          <button class="vcs-ghost-btn" style="padding:2px 7px;font-size:11px;" id="vcs-hold-close">✕</button>
        </div>
        <div style="font-size:11px;color:var(--vcs-muted);margin-top:3px;">Equilibrio alveolar con flujo 0 al final de espiración:</div>
        <div class="vcs-hold-grid">
          <div class="vcs-hold-kpi"><div class="lbl">PEEP Total</div><div class="val">${fmt(peeptot, 1)} <small>cmH₂O</small></div></div>
          <div class="vcs-hold-kpi"><div class="lbl">Auto-PEEP (PEEPi)</div><div class="val" style="color:${ipeep > 3 ? 'var(--vcs-red)' : 'var(--vcs-green)'}">${fmt(ipeep, 1)} <small>cmH₂O</small></div></div>
          <div class="vcs-hold-kpi"><div class="lbl">PEEP Programada</div><div class="val">${fmt(peepSet, 1)} <small>cmH₂O</small></div></div>
          <div class="vcs-hold-kpi"><div class="lbl">Estado atrapamiento</div><div class="val" style="font-size:12.5px;color:${ipeep > 3 ? 'var(--vcs-amber)' : 'var(--vcs-green)'}">${ipeep > 5 ? 'SEVERO' : (ipeep > 2 ? 'MODERADO' : 'AUSENTE')}</div></div>
        </div>
        <div style="margin-top:7px;font-size:11px;color:var(--vcs-muted);">${ipeep > 3 ? '⚠ Atrapamiento aéreo real: alargar Te (bajar FR / subir flujo) para descargar retorno venoso.' : '✓ Sin atrapamiento dinámico significativo al final de espiración.'}</div>
      `;
    }
    card.classList.add('open');
    document.getElementById('vcs-hold-close')?.addEventListener('click', () => card.classList.remove('open'));
    clearTimeout(S.holdToastTimer);
    S.holdToastTimer = setTimeout(() => card.classList.remove('open'), 11000);
  }

  // --------------------------------------------------------------------------
  // 8) OSCE TIMED CLINICAL CASES ENGINE
  // --------------------------------------------------------------------------
  function startOSCECase(caseId) {
    const c = CLINICAL_CASES.find(x => x.id === caseId);
    if (!c || !S.adapter) return;
    S.osce.activeCase = c;
    S.osce.elapsedSec = 0;
    S.osce.stability = 78;
    S.osce.lactate = 2.4;
    S.osce.stableStreakSec = 0;
    S.osce.holdInspDone = false;
    S.osce.holdExpDone = false;
    S.osce.finishedResult = null;
    S.osce.log = [`00:00 · Inicio: ${c.title}`];
    S.asv.applied = false;

    // Apply initial clinical scenario to simulator + asynchrony engine
    if (S.adapter.applyScenario) S.adapter.applyScenario(c.setup);
    S.asyncType = c.setup.asyncType || 'none';
    S.asyncPmus = c.setup.asyncPmus || 10;
    S.isync = !!c.setup.isync;
    computeAsynchronyMetrics();
    syncAsyncDockUI();
    closeModal();
    renderOSCEHud();
  }

  function stepOSCE(dtSec) {
    const o = S.osce;
    if (!o.activeCase || o.finishedResult || !S.adapter) return;
    const c = o.activeCase;
    const step = dtSec * o.speed;
    o.elapsedSec += step;

    const m = S.adapter.getMetrics ? S.adapter.getMetrics() : {};
    const cs = {
      aiPct: S.aiPct,
      isync: S.isync,
      asyncType: S.asyncType,
      holdInspDone: o.holdInspDone,
      holdExpDone: o.holdExpDone,
      asvApplied: S.asv.applied
    };

    const goalStates = c.goals.map(g => ({ ...g, met: !!g.check(m, cs) }));
    const metCount = goalStates.filter(g => g.met).length;
    const allMet = metCount === goalStates.length;

    // Real-time physiological evolution (deteriorate if critical targets fail, recover if met)
    let drift = 0;
    if (m.spo2 < 88) { drift -= 1.8 * step; o.lactate = clamp(o.lactate + 0.015 * step, 1.0, 9.5); }
    else if (m.spo2 >= 92) { drift += 0.7 * step; o.lactate = clamp(o.lactate - 0.008 * step, 1.0, 9.5); }
    if (m.dp > 18) drift -= 1.1 * step;
    if (m.autoPeep > 6) drift -= 1.2 * step;
    if (S.aiPct > 18) drift -= 0.7 * step;
    if (allMet) {
      drift += 1.8 * step;
      o.stableStreakSec += step;
    } else {
      o.stableStreakSec = Math.max(0, o.stableStreakSec - step * 0.5);
    }
    o.stability = clamp(o.stability + drift, 5, 100);

    // Periodic clinical evolution log note
    const secInt = Math.floor(o.elapsedSec);
    if (secInt > 0 && secInt % 30 === 0 && !o.log[0]?.startsWith(fmtClock(secInt))) {
      const note = allMet
        ? `${fmtClock(secInt)} · ✓ Todos los objetivos en meta (estabilizando ${Math.round(o.stableStreakSec)}/12s)`
        : (m.spo2 < 88
            ? `${fmtClock(secInt)} · ⚠ Hipoxemia sostenida (SpO₂ ${Math.round(m.spo2)}%), lactato ${fmt(o.lactate, 1)} mmol/L`
            : (m.autoPeep > 5
                ? `${fmtClock(secInt)} · ⚠ Auto-PEEP ${fmt(m.autoPeep, 1)} cmH₂O compromete retorno venoso`
                : `${fmtClock(secInt)} · Objetivos cumplidos: ${metCount}/${goalStates.length}`));
      o.log.unshift(note);
      if (o.log.length > 10) o.log.pop();
    }

    if (o.stableStreakSec >= 12 || o.elapsedSec >= c.durationSec || o.stability <= 8) {
      finishOSCECase(goalStates);
    } else {
      renderOSCEHud(goalStates);
    }
  }

  function finishOSCECase(precomputedGoals) {
    const o = S.osce;
    if (!o.activeCase || !S.adapter) return;
    const c = o.activeCase;
    const m = S.adapter.getMetrics ? S.adapter.getMetrics() : {};
    const cs = {
      aiPct: S.aiPct, isync: S.isync, asyncType: S.asyncType,
      holdInspDone: o.holdInspDone, holdExpDone: o.holdExpDone, asvApplied: S.asv.applied
    };
    const goals = precomputedGoals || c.goals.map(g => ({ ...g, met: !!g.check(m, cs) }));
    const metCount = goals.filter(g => g.met).length;
    const goalPts = Math.round((metCount / goals.length) * 65);
    const stabPts = Math.round((o.stability / 100) * 25);
    const timeBonus = o.stableStreakSec >= 12 ? 10 : Math.round((metCount / goals.length) * 5);
    const total = clamp(goalPts + stabPts + timeBonus, 0, 100);
    const grade = total >= 85 ? 'EXCELENTE (Aprobado con Distinción)' : (total >= 65 ? 'APROBADO (Seguro con mejoras)' : 'REQUIERE REPASO CLÍNICO');

    o.finishedResult = { total, grade, goals, elapsed: Math.round(o.elapsedSec), stability: Math.round(o.stability), lactate: o.lactate, debrief: c.debrief, title: c.title };
    renderOSCEHud(goals);
    openModal('cases');
  }

  function fmtClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function renderOSCEHud(goalStates) {
    const hud = document.getElementById('vcs-case-hud');
    const btn = document.getElementById('vcs-btn-cases');
    if (!hud) return;
    const o = S.osce;
    if (!o.activeCase) {
      hud.classList.remove('open');
      if (btn) { btn.dataset.active = 'false'; const b = btn.querySelector('.vcs-badge'); if (b) b.textContent = '6'; }
      return;
    }
    const c = o.activeCase;
    const goals = goalStates || c.goals.map(g => ({ ...g, met: false }));
    hud.classList.add('open');
    if (btn) {
      btn.dataset.active = 'true';
      const b = btn.querySelector('.vcs-badge');
      if (b) b.textContent = fmtClock(o.elapsedSec);
    }
    hud.innerHTML = `
      <div class="vcs-hud-top">
        <strong style="color:var(--vcs-amber);font-size:12px;">🏥 ${c.title}</strong>
        <span class="vcs-mono" style="font-weight:800;">${fmtClock(o.elapsedSec)}/${fmtClock(c.durationSec)}</span>
      </div>
      <div style="font-size:11px;color:var(--vcs-muted);margin-bottom:4px;">Estabilidad: <strong style="color:${o.stability < 50 ? 'var(--vcs-red)' : 'var(--vcs-green)'}">${Math.round(o.stability)}%</strong> · Lactato <strong class="vcs-mono">${fmt(o.lactate, 1)}</strong> · Racha meta <strong class="vcs-mono">${Math.round(o.stableStreakSec)}/12s</strong></div>
      <div class="vcs-hud-bar-wrap"><div class="vcs-hud-bar" style="width:${Math.round(o.stability)}%"></div></div>
      <div class="vcs-goal-list">
        ${goals.map(g => `<span class="vcs-goal-pill" data-met="${g.met}">${g.met ? '✓' : '○'} ${g.label}</span>`).join('')}
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;">
        <button class="vcs-ghost-btn" style="padding:3px 7px;font-size:10.5px;" id="vcs-hud-speed">Vel: ${o.speed}×</button>
        <button class="vcs-primary-btn" style="padding:3px 9px;font-size:10.5px;" id="vcs-hud-eval">Evaluar ahora</button>
        <button class="vcs-ghost-btn" style="padding:3px 7px;font-size:10.5px;" id="vcs-hud-stop">Salir</button>
      </div>
      <div class="vcs-hud-log">${o.log.slice(0, 3).map(l => `<div>${l}</div>`).join('')}</div>
    `;
    document.getElementById('vcs-hud-speed')?.addEventListener('click', () => { o.speed = o.speed === 1 ? 3 : 1; renderOSCEHud(goals); });
    document.getElementById('vcs-hud-eval')?.addEventListener('click', () => finishOSCECase());
    document.getElementById('vcs-hud-stop')?.addEventListener('click', () => { o.activeCase = null; o.finishedResult = null; renderOSCEHud(); });
  }

  // --------------------------------------------------------------------------
  // 9) INTERACTIVE SST / PRE-USE CALIBRATION RUNNER
  // --------------------------------------------------------------------------
  function runSSTSequence() {
    if (S.sst.running) return;
    S.sst.running = true;
    const fault = S.sst.injectFault;
    const results = [
      fault ? { st: 'fail', val: 'FALLO: Fuga 460 mL/min (> 200 mL/min)' } : { st: 'pass', val: 'OK · 34 mL/min (< 200)' },
      { st: 'pass', val: 'OK · 1,72 mL/cmH₂O compensada' },
      { st: 'pass', val: 'OK · Rinsp 2,1 / Resp 2,6 cmH₂O/L/s' },
      fault ? { st: 'fail', val: 'ALERTA: Deriva cero +0,9 L/min (recalibrar)' } : { st: 'pass', val: 'OK · Cero 0,00 L/min · Span ±1,2%' },
      { st: 'pass', val: 'OK · Celda O₂ 21,0% / 99,8% · Válvula OK' }
    ];
    S.sst.steps.forEach(st => { st.status = 'wait'; st.val = 'En cola...'; });
    renderModalTab();

    let idx = 0;
    const next = () => {
      if (idx >= S.sst.steps.length) {
        S.sst.running = false;
        renderModalTab();
        return;
      }
      S.sst.steps[idx].status = 'run';
      S.sst.steps[idx].val = 'Midiento presión/flujo...';
      renderModalTab();
      setTimeout(() => {
        S.sst.steps[idx].status = results[idx].st;
        S.sst.steps[idx].val = results[idx].val;
        idx++;
        renderModalTab();
        next();
      }, 420);
    };
    next();
  }

  // --------------------------------------------------------------------------
  // 10) DOM BUILDER & EVENT BINDING
  // --------------------------------------------------------------------------
  function buildUI() {
    if (document.getElementById('vcs-bezel')) return;
    document.body.classList.add('vcs-enabled');
    const isAprv = S.adapter && S.adapter.kind === 'aprv';

    // 1. Live Floating Alarm Banner
    const banner = document.createElement('div');
    banner.id = 'vcs-alarm-banner';
    banner.innerHTML = `<span class="vcs-al-txt">🚨 ALARMA</span><button class="vcs-al-act" id="vcs-al-mute">🔇 Silenciar 2m</button><button class="vcs-al-act" id="vcs-al-open">Ver límites</button>`;
    document.body.appendChild(banner);
    banner.querySelector('#vcs-al-mute').addEventListener('click', () => { S.alarms.silenceSec = 120; banner.className = ''; });
    banner.querySelector('#vcs-al-open').addEventListener('click', () => openModal('alarms'));

    // 2. Bottom PB-980 / Hamilton Bezel Bar
    const bezel = document.createElement('div');
    bezel.id = 'vcs-bezel';
    bezel.setAttribute('role', 'toolbar');
    bezel.setAttribute('aria-label', 'Consola Clínica del Ventilador');
    bezel.innerHTML = `
      <button type="button" class="vcs-btn" id="vcs-btn-hold-i" title="Oclusión teleinspiratoria 2,0 s (mide Pmeseta, ΔP, Cstat, Rstat)">⏸ Pausa Insp</button>
      <button type="button" class="vcs-btn" id="vcs-btn-hold-e" title="Oclusión teleespiratoria 2,0 s (mide PEEP total y Auto-PEEP)">⏸ Pausa Esp</button>
      <button type="button" class="vcs-btn" id="vcs-btn-o2" title="Preoxigenación O₂ 100% por 2 minutos">O₂ 100% <span class="vcs-badge">OFF</span></button>
      <span class="vcs-sep"></span>
      <button type="button" class="vcs-btn" id="vcs-btn-async" title="Inyectar 6 asincronías en vivo + IntelliSync+">⚡ Asincronías <span class="vcs-badge">AI 2%</span></button>
      ${!isAprv ? `<button type="button" class="vcs-btn" id="vcs-btn-asv" title="Modo Hamilton ASV (Ecuación de Otis + Mead)">🧠 ASV <span class="vcs-badge">Otis</span></button>` : ''}
      <button type="button" class="vcs-btn" id="vcs-btn-alarms" title="Límites de alarmas reales PB-980 / Hamilton">🚨 Alarmas <span class="vcs-badge">OK</span></button>
      <button type="button" class="vcs-btn" id="vcs-btn-sst" title="Calibración pre-uso SST PB-980 / Hamilton">🔧 SST</button>
      <button type="button" class="vcs-btn" id="vcs-btn-cases" title="Casos clínicos guiados con evolución temporal y evaluación OSCE">🏥 Casos OSCE <span class="vcs-badge">6</span></button>
      <span class="vcs-sep"></span>
      <button type="button" class="vcs-btn" id="vcs-btn-reset" title="Restablecer simulador a valores iniciales">↺</button>
    `;
    document.body.appendChild(bezel);

    // 3. Non-Blocking Floating Asynchrony & IntelliSync+ Dock
    const dock = document.createElement('div');
    dock.id = 'vcs-async-dock';
    dock.innerHTML = `
      <div class="vcs-dock-row" style="justify-content:space-between;">
        <div class="vcs-dock-row" id="vcs-async-chips">
          ${Object.values(ASYNC_DEFS).map(d => `<button type="button" class="vcs-chip" data-id="${d.id}" data-active="${d.id === 'none'}">${d.label}</button>`).join('')}
        </div>
        <div class="vcs-dock-row">
          <label style="font-size:11px;display:inline-flex;align-items:center;gap:4px;">Pmus <strong class="vcs-mono" id="vcs-pmus-val">12</strong><input type="range" id="vcs-pmus-sl" min="4" max="22" step="1" value="12" style="width:74px;accent-color:var(--vcs-purple);"></label>
          <button type="button" class="vcs-isync-toggle" id="vcs-isync-btn" data-on="false">IntelliSync+: OFF</button>
          <button type="button" class="vcs-ghost-btn" style="padding:3px 7px;font-size:11px;" id="vcs-async-flip" title="Mover barra arriba / abajo">⬇</button>
          <button type="button" class="vcs-ghost-btn" style="padding:3px 7px;font-size:11px;" id="vcs-async-close">✕</button>
        </div>
      </div>
      <div class="vcs-dock-meta">
        <div id="vcs-async-desc"><strong>Sincrónico:</strong> curvas limpias sin asincronía activa.</div>
        <div class="vcs-mono" id="vcs-async-kpi">AI: <strong>1,5%</strong> · Retardo gatillo: <strong>95 ms</strong></div>
      </div>
    `;
    document.body.appendChild(dock);

    // 4. Floating Hold Result Card
    const holdCard = document.createElement('div');
    holdCard.id = 'vcs-hold-card';
    document.body.appendChild(holdCard);

    // 5. Floating OSCE Case HUD
    const caseHud = document.createElement('div');
    caseHud.id = 'vcs-case-hud';
    document.body.appendChild(caseHud);

    // 6. Full Clinical Console Modal
    const backdrop = document.createElement('div');
    backdrop.id = 'vcs-modal-backdrop';
    backdrop.innerHTML = `
      <div id="vcs-modal" role="dialog" aria-modal="true" aria-label="Consola Clínica Ventilador">
        <div class="vcs-m-head">
          <div class="vcs-m-title">🩺 Consola Clínica PB-980 / Hamilton <span style="font-size:11px;font-weight:600;color:var(--vcs-muted);">· Réplica funcional clínica</span></div>
          <button type="button" class="vcs-ghost-btn" id="vcs-m-close">✕ Cerrar (Esc)</button>
        </div>
        <div class="vcs-m-tabs">
          <button type="button" class="vcs-tab" data-tab="asv">🧠 ASV (Otis + Mead)</button>
          <button type="button" class="vcs-tab" data-tab="alarms">🚨 Alarmas & Log</button>
          <button type="button" class="vcs-tab" data-tab="sst">🔧 Calibración SST</button>
          <button type="button" class="vcs-tab" data-tab="cases">🏥 Casos Clínicos OSCE</button>
        </div>
        <div class="vcs-m-body" id="vcs-m-body"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    // Wire Bezel buttons
    document.getElementById('vcs-btn-hold-i').addEventListener('click', () => runHold('INSP'));
    document.getElementById('vcs-btn-hold-e').addEventListener('click', () => runHold('EXP'));
    document.getElementById('vcs-btn-o2').addEventListener('click', toggleO2Boost);
    document.getElementById('vcs-btn-async').addEventListener('click', () => {
      S.asyncDockOpen = !S.asyncDockOpen;
      dock.classList.toggle('open', S.asyncDockOpen);
      document.getElementById('vcs-btn-async').dataset.active = S.asyncDockOpen ? 'true' : 'false';
      if (S.asyncDockOpen && S.adapter && S.adapter.enablePmusTrack) S.adapter.enablePmusTrack();
    });
    document.getElementById('vcs-btn-asv')?.addEventListener('click', () => openModal('asv'));
    document.getElementById('vcs-btn-alarms').addEventListener('click', () => openModal('alarms'));
    document.getElementById('vcs-btn-sst').addEventListener('click', () => openModal('sst'));
    document.getElementById('vcs-btn-cases').addEventListener('click', () => openModal('cases'));
    document.getElementById('vcs-btn-reset')?.addEventListener('click', () => {
      const topReset = document.getElementById('vm-reset-btn');
      if (topReset) topReset.click();
      else if (window.VMClinicalSuite && window.VMClinicalSuite.resetClinical) window.VMClinicalSuite.resetClinical();
    });

    // Wire Asynchrony Dock
    dock.querySelectorAll('#vcs-async-chips .vcs-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        S.asyncType = btn.dataset.id;
        computeAsynchronyMetrics();
        syncAsyncDockUI();
        if (S.adapter && S.adapter.onAsynchronyChange) S.adapter.onAsynchronyChange(S.asyncType, S.asyncPmus, S.isync);
      });
    });
    document.getElementById('vcs-pmus-sl').addEventListener('input', e => {
      S.asyncPmus = Number(e.target.value);
      computeAsynchronyMetrics();
      syncAsyncDockUI();
      if (S.adapter && S.adapter.onAsynchronyChange) S.adapter.onAsynchronyChange(S.asyncType, S.asyncPmus, S.isync);
    });
    document.getElementById('vcs-isync-btn').addEventListener('click', () => {
      S.isync = !S.isync;
      computeAsynchronyMetrics();
      syncAsyncDockUI();
      if (S.adapter && S.adapter.onAsynchronyChange) S.adapter.onAsynchronyChange(S.asyncType, S.asyncPmus, S.isync);
    });
    document.getElementById('vcs-async-flip').addEventListener('click', e => {
      const bot = dock.classList.toggle('pos-bottom');
      e.target.textContent = bot ? '⬆' : '⬇';
    });
    document.getElementById('vcs-async-close').addEventListener('click', () => {
      S.asyncDockOpen = false;
      dock.classList.remove('open');
      document.getElementById('vcs-btn-async').dataset.active = 'false';
    });

    // Wire Modal
    document.getElementById('vcs-m-close').addEventListener('click', closeModal);
    backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.modalOpen) closeModal(); });
    backdrop.querySelectorAll('.vcs-tab').forEach(t => t.addEventListener('click', () => {
      S.activeTab = t.dataset.tab;
      renderModalTab();
    }));

    syncAsyncDockUI();
  }

  function toggleO2Boost() {
    if (!S.adapter || !S.adapter.setFio2) return;
    const btn = document.getElementById('vcs-btn-o2');
    const badge = btn?.querySelector('.vcs-badge');
    if (S.o2BoostSec > 0) {
      S.o2BoostSec = 0;
      if (S.prevFio2 != null) S.adapter.setFio2(S.prevFio2);
      S.prevFio2 = null;
      if (btn) btn.dataset.active = 'false';
      if (badge) badge.textContent = 'OFF';
    } else {
      const m = S.adapter.getMetrics ? S.adapter.getMetrics() : {};
      S.prevFio2 = m.fio2 || 50;
      S.o2BoostSec = 120;
      S.adapter.setFio2(100);
      if (btn) btn.dataset.active = 'true';
      if (badge) badge.textContent = '2:00';
    }
  }

  function syncAsyncDockUI() {
    const dock = document.getElementById('vcs-async-dock');
    const def = ASYNC_DEFS[S.asyncType] || ASYNC_DEFS.none;
    if (dock) {
      dock.querySelectorAll('#vcs-async-chips .vcs-chip').forEach(b => {
        b.dataset.active = b.dataset.id === S.asyncType ? 'true' : 'false';
      });
      const pv = document.getElementById('vcs-pmus-val'); if (pv) pv.textContent = String(S.asyncPmus);
      const psl = document.getElementById('vcs-pmus-sl'); if (psl) psl.value = String(S.asyncPmus);
      const isb = document.getElementById('vcs-isync-btn');
      if (isb) {
        isb.dataset.on = S.isync ? 'true' : 'false';
        isb.textContent = S.isync ? 'IntelliSync+: ON (Insp+Esp)' : 'IntelliSync+: OFF';
      }
      const desc = document.getElementById('vcs-async-desc');
      if (desc) {
        desc.innerHTML = S.isync && S.asyncType !== 'none'
          ? `<strong>${def.label} + IntelliSync+:</strong> ${def.isyncNote}`
          : `<strong>${def.label}:</strong> ${def.sig} <em>Corrección: ${def.fix}</em>`;
      }
      const kpi = document.getElementById('vcs-async-kpi');
      if (kpi) {
        const col = S.aiPct >= 10 ? 'var(--vcs-red)' : 'var(--vcs-green)';
        kpi.innerHTML = `AI: <strong style="color:${col}">${fmt(S.aiPct, 1)}%</strong> · Gatillo: <strong>${S.triggerDelayMs} ms</strong>`;
      }
    }
    const btnA = document.getElementById('vcs-btn-async');
    if (btnA) {
      btnA.dataset.warn = (S.asyncType !== 'none' && S.aiPct >= 10) ? 'true' : 'false';
      const b = btnA.querySelector('.vcs-badge');
      if (b) b.textContent = S.asyncType === 'none' ? (S.isync ? 'IS+ ON' : 'OK') : `AI ${Math.round(S.aiPct)}%`;
    }
  }

  function openModal(tab) {
    S.activeTab = tab || S.activeTab;
    S.modalOpen = true;
    document.getElementById('vcs-modal-backdrop')?.classList.add('open');
    renderModalTab();
  }
  function closeModal() {
    S.modalOpen = false;
    document.getElementById('vcs-modal-backdrop')?.classList.remove('open');
  }

  function renderModalTab() {
    const body = document.getElementById('vcs-m-body');
    if (!body) return;
    document.querySelectorAll('#vcs-modal .vcs-tab').forEach(t => {
      t.dataset.active = t.dataset.tab === S.activeTab ? 'true' : 'false';
    });
    const m = S.adapter && S.adapter.getMetrics ? S.adapter.getMetrics() : { C: 40, R: 10, peep: 8, ppeak: 26, ve: 7.2, rr: 16, vte: 450, spo2: 96, etco2: 38 };

    if (S.activeTab === 'asv') {
      const calc = solveASV(m.C || 40, m.R || 10, m.peep || 8);
      body.innerHTML = `
        <div class="vcs-grid-2">
          <div class="vcs-panel">
            <h4>Parámetros Hamilton ASV (Otis 1950 + Mead)</h4>
            <div class="vcs-field"><span>Peso ideal (PBW)</span><span class="vcs-mono"><strong id="vcs-asv-pbw-v">${S.asv.pbw} kg</strong></span><input type="range" id="vcs-asv-pbw" min="40" max="110" step="2" value="${S.asv.pbw}"></div>
            <div class="vcs-field"><span>%MinVol objetivo</span><span class="vcs-mono"><strong id="vcs-asv-mv-v">${S.asv.minVolPct}%</strong></span><input type="range" id="vcs-asv-mv" min="60" max="220" step="10" value="${S.asv.minVolPct}"></div>
            <div class="vcs-field"><span>Pasv límite máx</span><span class="vcs-mono"><strong id="vcs-asv-pm-v">${S.asv.pMax} cmH₂O</strong></span><input type="range" id="vcs-asv-pm" min="22" max="38" step="1" value="${S.asv.pMax}"></div>
            <div style="margin-top:10px;padding:9px;border-radius:9px;background:rgba(45,212,191,0.09);border:1px solid var(--vcs-accent);font-size:12px;">
              <div>Fenotipo detectado: <strong>${calc.lungClass}</strong> (RCe = <strong class="vcs-mono">${fmt(calc.RCe, 2)} s</strong>)</div>
              <div style="margin-top:4px;">Objetivo óptimo: <strong class="vcs-mono" style="color:var(--vcs-accent);font-size:14px;">Vt ${calc.vtOptMl} mL (${fmt(calc.vtPerKg, 1)} mL/kg) × FR ${calc.fOpt} rpm</strong></div>
              <div style="font-size:11px;color:var(--vcs-muted);margin-top:3px;">VM meta ${fmt(calc.mvTargetL, 1)} L/min · ΔP estimada ${fmt(calc.dpEst, 1)} cmH₂O · Límite anti-AutoPEEP (3τ): ≤ ${Math.round(calc.fMaxAutoPeep)} rpm</div>
            </div>
            <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
              <button type="button" class="vcs-primary-btn" id="vcs-asv-apply">✓ Aplicar objetivo ASV al ventilador</button>
              <button type="button" class="vcs-ghost-btn" id="vcs-asv-auto">${S.asv.autoLoop ? '🟢 Lazo Cerrado ASV: ON' : '⚪ Lazo Cerrado ASV: OFF'}</button>
            </div>
          </div>
          <div class="vcs-panel">
            <h4>Ventana de Seguridad ASV (Curva de Otis)</h4>
            <canvas id="vcs-asv-canvas"></canvas>
            <div style="font-size:11px;color:var(--vcs-muted);margin-top:6px;">
              <strong>Caja verde:</strong> fronteras anti-volutrauma, anti-barotrauma y anti-AutoPEEP (3×RCe). <strong>Línea ámbar:</strong> hipérbola de VM objetivo. Al cambiar C o R del paciente (SDRA vs EPOC), el punto cian recalcula en vivo el mínimo trabajo respiratorio.
            </div>
          </div>
        </div>
      `;
      drawASVCanvas(calc, m);
      ['pbw', 'mv', 'pm'].forEach(k => {
        const el = document.getElementById('vcs-asv-' + k);
        el?.addEventListener('input', () => {
          if (k === 'pbw') S.asv.pbw = Number(el.value);
          if (k === 'mv') S.asv.minVolPct = Number(el.value);
          if (k === 'pm') S.asv.pMax = Number(el.value);
          renderModalTab();
        });
      });
      document.getElementById('vcs-asv-apply')?.addEventListener('click', () => {
        S.asv.applied = true;
        if (S.adapter && S.adapter.applyASV) S.adapter.applyASV(calc);
        const btn = document.getElementById('vcs-btn-asv');
        if (btn) { btn.dataset.active = 'true'; const b = btn.querySelector('.vcs-badge'); if (b) b.textContent = `${calc.fOpt}×${calc.vtOptMl}`; }
        renderModalTab();
      });
      document.getElementById('vcs-asv-auto')?.addEventListener('click', () => {
        S.asv.autoLoop = !S.asv.autoLoop;
        if (S.asv.autoLoop) { S.asv.applied = true; if (S.adapter && S.adapter.applyASV) S.adapter.applyASV(calc); }
        renderModalTab();
      });
    } else if (S.activeTab === 'alarms') {
      const al = S.alarms;
      body.innerHTML = `
        <div class="vcs-grid-2">
          <div class="vcs-panel">
            <h4>Límites de Alarma PB-980 / Hamilton</h4>
            <div class="vcs-field"><span>Ppico Máxima (cmH₂O)</span><input type="number" id="al-ppeak" value="${al.ppeakMax}" min="20" max="60"></div>
            <div class="vcs-field"><span>VM Mínimo (L/min)</span><input type="number" id="al-vemin" value="${al.veMin}" min="1" max="12" step="0.5"></div>
            <div class="vcs-field"><span>VM Máximo (L/min)</span><input type="number" id="al-vemax" value="${al.veMax}" min="8" max="25" step="0.5"></div>
            <div class="vcs-field"><span>FR Máxima (rpm)</span><input type="number" id="al-rrmax" value="${al.rrMax}" min="18" max="50"></div>
            <div class="vcs-field"><span>Vt Mín / Máx (mL)</span><span><input type="number" id="al-vtmin" value="${al.vtMin}" step="20" style="width:62px;"> / <input type="number" id="al-vtmax" value="${al.vtMax}" step="20" style="width:62px;"></span></div>
            <div class="vcs-field"><span>SpO₂ Mínima (%)</span><input type="number" id="al-spo2" value="${al.spo2Min}" min="75" max="96"></div>
            <div class="vcs-field"><span>EtCO₂ Máximo (mmHg)</span><input type="number" id="al-etco2" value="${al.etco2Max}" min="38" max="80"></div>
            <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:8px;">
              <button type="button" class="vcs-primary-btn" id="al-autoset">Auto-Ajuste ±20%</button>
              <button type="button" class="vcs-ghost-btn" id="al-sound">${al.soundOn ? '🔊 Audio UCI: ON' : '🔇 Audio UCI: OFF'}</button>
              <button type="button" class="vcs-ghost-btn" id="al-reset">↺ Limpiar Log</button>
            </div>
          </div>
          <div class="vcs-panel">
            <h4>Alarmas Activas y Registro (Alarm Log)</h4>
            ${al.active.length
              ? al.active.map(a => `<div class="vcs-sst-row" style="border-color:${a.sev === 'high' ? 'var(--vcs-red)' : 'var(--vcs-amber)'};"><span>${a.msg}</span><span class="vcs-status-pill ${a.sev === 'high' ? 'vcs-st-fail' : 'vcs-st-run'}">${a.sev === 'high' ? 'ALTA' : 'MEDIA'}</span></div>`).join('')
              : '<div style="padding:10px;border-radius:8px;background:rgba(52,211,153,0.10);color:var(--vcs-green);font-weight:700;margin-bottom:8px;">✓ Sin alarmas activas — todos los parámetros dentro de rango.</div>'}
            <div style="font-size:11px;color:var(--vcs-muted);margin:8px 0 4px;font-weight:700;">HISTORIAL RECIENTE:</div>
            <div style="max-height:170px;overflow-y:auto;font-size:11px;" class="vcs-mono">
              ${al.log.length ? al.log.map(l => `<div style="padding:3px 0;border-bottom:1px solid var(--vcs-border);">[${l.ts}] ${l.msg}</div>`).join('') : '<div style="color:var(--vcs-muted);">Sin eventos registrados.</div>'}
            </div>
          </div>
        </div>
      `;
      const bindNum = (id, key) => document.getElementById(id)?.addEventListener('change', e => { al[key] = Number(e.target.value); evaluateAlarms(m); renderModalTab(); });
      bindNum('al-ppeak', 'ppeakMax'); bindNum('al-vemin', 'veMin'); bindNum('al-vemax', 'veMax');
      bindNum('al-rrmax', 'rrMax'); bindNum('al-vtmin', 'vtMin'); bindNum('al-vtmax', 'vtMax');
      bindNum('al-spo2', 'spo2Min'); bindNum('al-etco2', 'etco2Max');
      document.getElementById('al-autoset')?.addEventListener('click', () => {
        al.ppeakMax = Math.max(30, Math.round((m.ppeak || 28) + 8));
        al.veMin = Math.max(2.5, Math.round((m.ve || 7) * 0.75 * 10) / 10);
        al.veMax = Math.round((m.ve || 7) * 1.35 * 10) / 10;
        al.rrMax = Math.max(26, Math.round((m.rr || 16) + 10));
        al.vtMin = Math.max(200, Math.round((m.vte || 440) * 0.75));
        al.vtMax = Math.round((m.vte || 440) * 1.30);
        evaluateAlarms(m); renderModalTab();
      });
      document.getElementById('al-sound')?.addEventListener('click', () => { al.soundOn = !al.soundOn; renderModalTab(); });
      document.getElementById('al-reset')?.addEventListener('click', () => { al.log = []; al.silenceSec = 0; renderModalTab(); });
    } else if (S.activeTab === 'sst') {
      const anyFail = S.sst.steps.some(s => s.status === 'fail');
      const allPass = S.sst.steps.every(s => s.status === 'pass');
      body.innerHTML = `
        <div class="vcs-panel">
          <h4>Short Self Test (SST PB-980) & Pre-Use Check (Hamilton)</h4>
          <p style="margin:0 0 10px;color:var(--vcs-muted);font-size:12px;">Ejecuta la secuencia pre-uso de verificación de circuito corrugado, fugas, compliance compresible, sensor de flujo proximal y celda de O₂ antes de conectar al paciente.</p>
          ${S.sst.steps.map(st => `
            <div class="vcs-sst-row">
              <div><strong>${st.name}</strong><div class="vcs-mono" style="font-size:11px;color:var(--vcs-muted);">${st.val}</div></div>
              <span class="vcs-status-pill vcs-st-${st.status}">${st.status === 'wait' ? 'PENDIENTE' : (st.status === 'run' ? 'MIDIENDO...' : (st.status === 'pass' ? 'APROBADO' : 'FALLO'))}</span>
            </div>
          `).join('')}
          <div style="display:flex;gap:9px;align-items:center;flex-wrap:wrap;margin-top:10px;">
            <button type="button" class="vcs-primary-btn" id="sst-run">${S.sst.running ? 'Ejecutando SST...' : '▶ Ejecutar SST / Pre-Use Check'}</button>
            <label style="font-size:11.5px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
              <input type="checkbox" id="sst-fault" ${S.sst.injectFault ? 'checked' : ''}> Simular fallo de fuga/sensor (docencia)
            </label>
          </div>
          ${allPass ? '<div style="margin-top:10px;padding:8px 10px;border-radius:8px;background:rgba(52,211,153,0.14);color:var(--vcs-green);font-weight:700;">✓ SST APROBADO: Compliance del circuito compensada (1,72 mL/cmH₂O). Ventilador listo para conectar paciente.</div>' : ''}
          ${anyFail ? '<div style="margin-top:10px;padding:8px 10px;border-radius:8px;background:rgba(244,63,94,0.16);color:var(--vcs-red);font-weight:700;">⛔ SST FALLIDO: Revisar conexiones de rama espiratoria, filtro HME y recalibrar sensor de flujo proximal antes de ventilar.</div>' : ''}
        </div>
      `;
      document.getElementById('sst-run')?.addEventListener('click', runSSTSequence);
      document.getElementById('sst-fault')?.addEventListener('change', e => { S.sst.injectFault = e.target.checked; });
    } else if (S.activeTab === 'cases') {
      const res = S.osce.finishedResult;
      const isAprv = S.adapter && S.adapter.kind === 'aprv';
      body.innerHTML = `
        ${res ? `
          <div class="vcs-score-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div><strong style="font-size:15px;">🏆 Evaluación OSCE: ${res.title}</strong><div style="font-size:12px;color:var(--vcs-green);font-weight:700;">${res.grade}</div></div>
              <div class="vcs-mono" style="font-size:26px;font-weight:900;color:var(--vcs-accent);">${res.total}/100</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;">
              ${res.goals.map(g => `<span class="vcs-goal-pill" data-met="${g.met}">${g.met ? '✓' : '✕'} ${g.label}</span>`).join('')}
            </div>
            <div style="font-size:11.5px;color:var(--vcs-fg);"><strong>Debriefing clínico:</strong> ${res.debrief}</div>
            <div style="font-size:11px;color:var(--vcs-muted);margin-top:5px;">Tiempo: ${fmtClock(res.elapsed)} · Estabilidad final: ${res.stability}% · Lactato final: ${fmt(res.lactate, 1)} mmol/L</div>
          </div>
        ` : ''}
        <div class="vcs-grid-2">
          ${CLINICAL_CASES.map(c => {
            const match = (isAprv && c.family === 'aprv') || (!isAprv && c.family === 'conv');
            return `
              <div class="vcs-case-card ${match ? 'recommended' : ''}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span class="vcs-case-tag">${c.badge}</span>
                  ${match ? '<span style="font-size:10px;font-weight:800;color:var(--vcs-green);">★ Ideal aquí</span>' : '<span style="font-size:10px;color:var(--vcs-muted);">Modo alterno</span>'}
                </div>
                <strong style="font-size:13px;">${c.title}</strong>
                <div style="font-size:11.5px;color:var(--vcs-muted);">${c.vignette}</div>
                <div class="vcs-goal-list">${c.goals.map(g => `<span class="vcs-goal-pill">○ ${g.label}</span>`).join('')}</div>
                <button type="button" class="vcs-primary-btn vcs-start-case" data-id="${c.id}" style="margin-top:auto;">▶ Iniciar caso (${fmtClock(c.durationSec)})</button>
              </div>
            `;
          }).join('')}
        </div>
      `;
      body.querySelectorAll('.vcs-start-case').forEach(b => b.addEventListener('click', () => startOSCECase(b.dataset.id)));
    }
  }

  // --------------------------------------------------------------------------
  // 11) PERIODIC CLINICAL CLOCK (1 Hz: O2 Boost, Alarms, ASV Auto, OSCE Evolution)
  // --------------------------------------------------------------------------
  let clockHandle = null;
  function startClinicalClock() {
    if (clockHandle) return;
    clockHandle = setInterval(() => {
      if (!S.adapter) return;
      // O2 100% countdown
      if (S.o2BoostSec > 0) {
        S.o2BoostSec = Math.max(0, S.o2BoostSec - 1);
        const btn = document.getElementById('vcs-btn-o2');
        const badge = btn?.querySelector('.vcs-badge');
        if (S.o2BoostSec === 0) {
          if (S.prevFio2 != null && S.adapter.setFio2) S.adapter.setFio2(S.prevFio2);
          S.prevFio2 = null;
          if (btn) btn.dataset.active = 'false';
          if (badge) badge.textContent = 'OFF';
        } else if (badge) {
          badge.textContent = fmtClock(S.o2BoostSec);
        }
      }
      // Alarm silence countdown
      if (S.alarms.silenceSec > 0) S.alarms.silenceSec = Math.max(0, S.alarms.silenceSec - 1);

      const m = S.adapter.getMetrics ? S.adapter.getMetrics() : null;
      if (m) {
        evaluateAlarms(m);
        if (S.asv.autoLoop && S.adapter.applyASV) {
          const calc = solveASV(m.C || 40, m.R || 10, m.peep || 8);
          S.adapter.applyASV(calc);
        }
      }
      stepOSCE(1);
    }, 1000);
  }

  // --------------------------------------------------------------------------
  // 12) PUBLIC API
  // --------------------------------------------------------------------------
  window.VMClinicalSuite = {
    state: S,
    ASYNC_DEFS,
    CLINICAL_CASES,
    init(adapter) {
      S.adapter = adapter || {};
      computeAsynchronyMetrics();
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { buildUI(); startClinicalClock(); });
      } else {
        buildUI();
        startClinicalClock();
      }
      S.initialized = true;
    },
    modifySample,
    drawAsynchronyOverlay,
    solveASV,
    runHold,
    openModal,
    startOSCECase,
    resetClinical() {
      S.asyncType = 'none';
      S.asyncPmus = 12;
      S.isync = false;
      computeAsynchronyMetrics();
      syncAsyncDockUI();
      if (S.adapter && S.adapter.onAsynchronyChange) S.adapter.onAsynchronyChange('none', 12, false);
      if (S.o2BoostSec > 0) {
        S.o2BoostSec = 0;
        if (S.prevFio2 != null && S.adapter && S.adapter.setFio2) S.adapter.setFio2(S.prevFio2);
        S.prevFio2 = null;
        const o2b = document.getElementById('vcs-btn-o2');
        if (o2b) { o2b.dataset.active = 'false'; const b = o2b.querySelector('.vcs-badge'); if (b) b.textContent = 'OFF'; }
      }
      S.asv.autoLoop = false;
      S.asv.applied = false;
      const asvb = document.getElementById('vcs-btn-asv');
      if (asvb) { asvb.dataset.active = 'false'; const b = asvb.querySelector('.vcs-badge'); if (b) b.textContent = 'Otis'; }
      S.alarms.log = [];
      S.alarms.silenceSec = 0;
      document.getElementById('vcs-hold-card')?.classList.remove('open');
      S.osce.activeCase = null;
      S.osce.finishedResult = null;
      renderOSCEHud();
      closeModal();
    }
  };

  if (window.__VM_SUITE_ADAPTER) {
    window.VMClinicalSuite.init(window.__VM_SUITE_ADAPTER);
  }
})();
