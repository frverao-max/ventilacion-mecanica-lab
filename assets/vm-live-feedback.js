/* ============================================================================
   UNIVERSAL LIVE FEEDBACK ENGINE (BARRA FIJA + REALCE LENTO 5,0 s + VENTANA)
   Se acopla automáticamente a cualquier simulador sin tocar su motor físico.
   ============================================================================ */
(() => {
  'use strict';

  // Evitar duplicación si el simulador ya trae su barra/panel nativo (#live-change-bar o #live-change-feed)
  if (document.getElementById('live-change-bar') || document.getElementById('live-change-feed') || document.getElementById('change-feed') || document.getElementById('vmfb-bar')) return;

  function boot() {
    if (document.getElementById('live-change-bar') || document.getElementById('live-change-feed') || document.getElementById('change-feed') || document.getElementById('vmfb-bar')) return;

    // 1. Inyectar Barra Fija Superior + Ventana Emergente Inferior
    const bar = document.createElement('section');
    bar.id = 'vmfb-bar';
    bar.className = 'vmfb-bar';
    bar.setAttribute('aria-live', 'polite');
    bar.innerHTML = `
      <div class="vmfb-left">
        <span class="vmfb-tag" id="vmfb-tag">⚡ CAMBIOS EN VIVO</span>
        <span class="vmfb-action" id="vmfb-action">Mueve cualquier control o perilla para ver qué salidas cambian en paralelo</span>
      </div>
      <div class="vmfb-chips" id="vmfb-chips">
        <span class="vmfb-chip info">Realce lento 5,0 s activo en cada tarjeta modificada</span>
      </div>
      <div class="vmfb-right">
        <button type="button" id="vmfb-toggle" class="vmfb-toggle" data-active="true">🔔 Ventana: ON</button>
      </div>
    `;

    const header = document.querySelector('header');
    const main = document.querySelector('main');
    if (header && header.parentNode) {
      header.insertAdjacentElement('afterend', bar);
    } else if (main && main.parentNode) {
      main.insertAdjacentElement('beforebegin', bar);
    } else {
      document.body.insertAdjacentElement('afterbegin', bar);
    }

    const popup = document.createElement('div');
    popup.id = 'vmfb-popup';
    popup.setAttribute('role', 'status');
    popup.setAttribute('aria-live', 'polite');
    popup.innerHTML = `
      <div class="vmfb-p-head">
        <div class="vmfb-p-title">
          <span class="vmfb-tag" id="vmfb-p-tag">CAMBIO</span>
          <span id="vmfb-p-action">Ajuste realizado</span>
        </div>
        <button type="button" class="vmfb-p-close" id="vmfb-p-close" aria-label="Cerrar">×</button>
      </div>
      <div class="vmfb-p-chips" id="vmfb-p-chips"></div>
      <div class="vmfb-p-where" id="vmfb-p-where"></div>
      <div class="vmfb-p-prog" id="vmfb-p-prog"></div>
    `;
    document.body.appendChild(popup);

    // Referencias UI
    const elTag = document.getElementById('vmfb-tag');
    const elAction = document.getElementById('vmfb-action');
    const elChips = document.getElementById('vmfb-chips');
    const elToggle = document.getElementById('vmfb-toggle');
    const pTag = document.getElementById('vmfb-p-tag');
    const pAction = document.getElementById('vmfb-p-action');
    const pChips = document.getElementById('vmfb-p-chips');
    const pWhere = document.getElementById('vmfb-p-where');
    const pProg = document.getElementById('vmfb-p-prog');

    let popupOn = true;
    let popupTimer = null;
    let popupHover = false;
    let popupRemMs = 6800;
    let popupStart = 0;

    function hidePopup() {
      clearTimeout(popupTimer);
      popupTimer = null;
      popup.classList.remove('show', 'running');
    }

    function scheduleHide(ms) {
      clearTimeout(popupTimer);
      popupRemMs = ms;
      popupStart = performance.now();
      popupTimer = setTimeout(() => { if (!popupHover) hidePopup(); }, ms);
    }

    popup.addEventListener('mouseenter', () => {
      popupHover = true;
      clearTimeout(popupTimer);
      popupRemMs = Math.max(1200, popupRemMs - (performance.now() - popupStart));
    });
    popup.addEventListener('mouseleave', () => {
      popupHover = false;
      if (popup.classList.contains('show')) scheduleHide(popupRemMs);
    });
    document.getElementById('vmfb-p-close').addEventListener('click', hidePopup);
    elToggle.addEventListener('click', () => {
      popupOn = !popupOn;
      elToggle.dataset.active = popupOn ? 'true' : 'false';
      elToggle.textContent = popupOn ? '🔔 Ventana: ON' : '🔕 Ventana: OFF';
      if (!popupOn) hidePopup();
    });

    // 2. Descubrimiento inteligente de tarjetas/lecturas de salida numéricas
    const INPUT_VAL_RE = /^(val-|v-in-|lbl-in-|out-in-|c-.*-val|l[1-5]-v-)/i;
    const IGNORE_ID_RE = /^(vmfb-|hover-popover|hp-|step-counter|btn-|in-|c-|p-|sel-|chk-|pill-)/i;

    function parseNum(txt) {
      if (!txt) return null;
      const clean = txt.replace(/\u2212/g, '-').replace(/,/g, '.');
      const m = clean.match(/-?\d+(?:\.\d+)?/);
      if (!m) return null;
      const v = parseFloat(m[0]);
      return Number.isFinite(v) ? v : null;
    }

    function findCardContainer(el) {
      let cur = el;
      for (let depth = 0; depth < 5 && cur && cur !== document.body; depth++) {
        const cls = (cur.className && typeof cur.className === 'string') ? cur.className : '';
        if (/(kpi-card|vital-card|tel-item|metric|stat-card|card\b|rounded-xl|rounded-lg)/.test(cls)) {
          // Evitar contenedores gigantes que envuelven toda una columna o sección
          const r = cur.getBoundingClientRect();
          if (r.width > 40 && r.width < 520 && r.height > 24 && r.height < 260) return cur;
        }
        cur = cur.parentElement;
      }
      return el.parentElement || el;
    }

    function inferMetricLabel(el, card) {
      const id = el.id || '';
      const idMap = [
        [/spo2/i, 'SpO₂', '%'],
        [/pao2/i, 'PaO₂', ''],
        [/pafi|pf\b/i, 'PaFi', ''],
        [/paco2|co2/i, 'PaCO₂', ''],
        [/etco2/i, 'EtCO₂', ''],
        [/\bph\b/i, 'pH', ''],
        [/shunt/i, 'Shunt', '%'],
        [/vdvt|vd\b|dead/i, 'Vd/Vt', '%'],
        [/pmean|pmva|map_aw/i, 'Pmva', ''],
        [/pplat|meseta/i, 'Pplat', ''],
        [/ppeak|ppico|pmax/i, 'Ppico', ''],
        [/dp\b|driving/i, 'ΔP', ''],
        [/ipeep|autopeep|palv/i, 'Palv/iPEEP', ''],
        [/pam|map\b/i, 'PAM', ''],
        [/\bcut\b|pef/i, 'Corte PEF', '%'],
        [/\bvt\b|vrel|vol/i, 'Vt', ' mL'],
        [/\bve\b|mv\b/i, 'VE', ' L/m'],
        [/\brr\b|fr\b/i, 'FR', ' rpm'],
        [/pcthigh/i, '% P alta', '%'],
        [/\btau\b/i, 'τ', ' s'],
        [/\bhco3\b/i, 'HCO₃', '']
      ];
      for (const [re, name, unit] of idMap) {
        if (re.test(id)) return { name, unit };
      }
      if (card) {
        const lblEl = card.querySelector('.kpi-lbl, .tel-lbl, .vc-top, .text-xs, label, span');
        if (lblEl && lblEl !== el) {
          const raw = lblEl.textContent.trim().replace(/\s+/g, ' ');
          if (raw.length >= 2 && raw.length <= 24) {
            const unit = /%/.test(el.textContent) ? '%' : '';
            return { name: raw, unit };
          }
        }
      }
      return { name: id.replace(/^(m-|kpi-|tel-|out-|v-)/i, '').toUpperCase() || 'Valor', unit: /%/.test(el.textContent) ? '%' : '' };
    }

    function pickTone(name, delta, newVal) {
      const n = name.toLowerCase();
      if (/spo2|pao2|pafi/.test(n)) return delta > 0 ? 'ok' : 'err';
      if (/shunt/.test(n)) return delta < 0 ? 'ok' : 'err';
      if (/vd|dead|espacio/.test(n)) return delta > 0 ? 'over' : 'ok';
      if (/paco2|co2/.test(n)) return delta > 0 ? 'err' : 'ok';
      if (/pam|gc\b/.test(n)) return delta < 0 ? 'err' : 'ok';
      if (/pplat|ppico|driving|Δp/.test(n)) return (delta > 0 && newVal >= 30) ? 'err' : (delta > 0 ? 'warn' : 'ok');
      if (/corte|pef/.test(n)) return (newVal >= 50 && newVal <= 78) ? 'ok' : (newVal <= 10 ? 'err' : 'warn');
      return 'info';
    }

    function captureSnapshot() {
      const snap = new Map();
      const nodes = document.querySelectorAll('[id]');
      for (const el of nodes) {
        const id = el.id;
        if (!id || IGNORE_ID_RE.test(id) || INPUT_VAL_RE.test(id)) continue;
        if (el.tagName === 'INPUT' || el.tagName === 'BUTTON' || el.tagName === 'SELECT' || el.tagName === 'CANVAS') continue;
        if (el.closest('#vmfb-bar, #vmfb-popup, #hover-popover, .knob-card, .card input')) continue;
        if (el.children.length > 2) continue;
        // Excluir lecturas dentro de la misma tarjeta que un slider (esas son el input, no salidas)
        const parentCard = el.closest('.card, .knob-card');
        if (parentCard && parentCard.querySelector('input[type="range"]')) continue;

        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;

        const txt = el.textContent.trim();
        if (txt.length === 0 || txt.length > 36) continue;
        const num = parseNum(txt);
        if (num === null) continue;

        snap.set(id, { el, num, txt, card: findCardContainer(el) });
      }
      return snap;
    }

    const spotTimers = new WeakMap();
    function triggerSpotlight(card, tone, deltaTxt) {
      if (!card) return;
      if (spotTimers.has(card)) clearTimeout(spotTimers.get(card));
      card.classList.remove('vmfb-spot-active', 'vmfb-spot-ok', 'vmfb-spot-err', 'vmfb-spot-warn', 'vmfb-spot-over', 'vmfb-spot-info');
      card.querySelectorAll(':scope > .vmfb-delta').forEach(n => n.remove());
      void card.offsetWidth;
      card.classList.add('vmfb-spot-active', `vmfb-spot-${tone}`);
      if (deltaTxt) {
        const d = document.createElement('span');
        d.className = 'vmfb-delta';
        d.textContent = deltaTxt;
        card.appendChild(d);
      }
      spotTimers.set(card, setTimeout(() => {
        card.classList.remove('vmfb-spot-active', 'vmfb-spot-ok', 'vmfb-spot-err', 'vmfb-spot-warn', 'vmfb-spot-over', 'vmfb-spot-info');
        card.querySelectorAll(':scope > .vmfb-delta').forEach(n => n.remove());
      }, 5050));
    }

    function fmtNum(v) {
      if (Math.abs(v) < 10 && Math.abs(v % 1) > 0.01) return v.toFixed(2).replace('.', ',');
      if (Math.abs(v % 1) > 0.04) return v.toFixed(1).replace('.', ',');
      return String(Math.round(v));
    }

    function getControlName(el) {
      if (!el) return 'Control';
      const aria = el.getAttribute('aria-label');
      if (aria) return aria;
      const card = el.closest('.card, .knob-card, div');
      if (card) {
        const lbl = card.querySelector('.card-title, label, .font-bold');
        if (lbl) return lbl.textContent.trim().replace(/\s+/g, ' ').slice(0, 28);
      }
      return el.id || 'Parámetro';
    }

    let lastSpotTs = 0;

    function announceDiff(actionTxt, badgeTxt, beforeSnap, afterSnap, isLiveDrag) {
      const now = performance.now();
      const fireSpot = !isLiveDrag || (now - lastSpotTs >= 180);
      if (fireSpot) lastSpotTs = now;

      const diffs = [];
      const seenCards = new Set();
      const seenNames = new Set();
      for (const [id, after] of afterSnap.entries()) {
        const before = beforeSnap.get(id);
        if (!before) continue;
        const delta = after.num - before.num;
        if (Math.abs(delta) < 0.05) continue;
        const meta = inferMetricLabel(after.el, after.card);
        const normName = meta.name.toLowerCase();
        if (seenNames.has(normName)) continue;
        seenNames.add(normName);
        const tone = pickTone(meta.name, delta, after.num);
        const arrow = delta > 0 ? '↑' : '↓';
        const dTxt = `${arrow} ${delta > 0 ? '+' : '−'}${fmtNum(Math.abs(delta))}${meta.unit}`;
        diffs.push({
          id,
          card: after.card,
          name: meta.name,
          unit: meta.unit,
          tone,
          deltaTxt: dTxt,
          chipTxt: `${arrow} ${meta.name} ${fmtNum(before.num)}→${fmtNum(after.num)}${meta.unit}`,
          priority: /spo2|shunt|vd|paco2|pam|pplat|corte|palv/i.test(meta.name) ? 2 : 1
        });
      }

      if (diffs.length === 0) return;
      diffs.sort((a, b) => b.priority - a.priority);
      const top = diffs.slice(0, 6);

      if (fireSpot) {
        for (const item of top) {
          if (seenCards.has(item.card)) continue;
          seenCards.add(item.card);
          triggerSpotlight(item.card, item.tone, item.deltaTxt);
        }
      }

      // Tono dominante
      let mainTone = 'info';
      if (top.some(x => x.tone === 'over')) mainTone = 'over';
      else if (top.some(x => x.tone === 'err')) mainTone = 'err';
      else if (top.some(x => x.tone === 'ok')) mainTone = 'ok';
      else if (top.some(x => x.tone === 'warn')) mainTone = 'warn';

      const colMap = { ok: '#34D399', err: '#F87171', warn: '#F59E0B', over: '#C084FC', info: '#2DD4BF' };
      const col = colMap[mainTone] || '#2DD4BF';
      const chipsHtml = top.map(x => `<span class="vmfb-chip ${x.tone}">${x.chipTxt}</span>`).join('');

      // A) Barra fija superior (siempre en vivo 0 ms!)
      bar.style.borderLeftColor = col;
      bar.style.setProperty('--vmfb-col', col);
      elTag.textContent = `⚡ ${badgeTxt}`;
      elTag.style.borderColor = col;
      elTag.style.color = col;
      elAction.textContent = actionTxt;
      elChips.innerHTML = chipsHtml;
      if (!isLiveDrag) {
        bar.classList.remove('vmfb-pulse');
        void bar.offsetWidth;
        bar.classList.add('vmfb-pulse');
      }

      // B) Ventana emergente inferior (al soltar o hacer clic, si Ventana ON)
      if (popupOn && !isLiveDrag) {
        const hp = document.getElementById('hover-popover');
        if (hp) { hp.classList.remove('show'); hp.classList.add('hidden'); }
        popup.style.borderColor = col;
        pTag.style.borderColor = col;
        pTag.style.color = col;
        pProg.style.background = col;
        pTag.textContent = badgeTxt;
        pAction.textContent = actionTxt;
        pChips.innerHTML = chipsHtml;
        pWhere.innerHTML = `<strong>Tarjetas iluminadas (5,0 s):</strong> ${top.map(x => x.name).join(' · ')}. <span style="opacity:0.75;">(Pasa el mouse aquí para pausar)</span>`;

        popup.classList.remove('running');
        void popup.offsetWidth;
        popup.classList.add('show', 'running');
        scheduleHide(6800);
      }
    }

    // 3. Captura global en cualquier slider / select / botón del simulador
    let dragState = null;
    let dragTimer = null;

    document.addEventListener('pointerdown', e => {
      const el = e.target.closest('input[type="range"], select, button');
      if (!el || el.closest('#vmfb-bar, #vmfb-popup')) return;
      if (el.tagName === 'INPUT') {
        dragState = {
          el,
          name: getControlName(el),
          fromVal: el.value,
          snap: captureSnapshot()
        };
      }
    }, true);

    document.addEventListener('input', e => {
      const el = e.target;
      if (!el || el.tagName !== 'INPUT' || el.type !== 'range') return;
      if (!dragState || dragState.el !== el) {
        dragState = {
          el,
          name: getControlName(el),
          fromVal: el.defaultValue || el.value,
          snap: captureSnapshot()
        };
      }
      // Esperar al microtask/frame donde el simulador ya actualizó el DOM
      requestAnimationFrame(() => {
        if (!dragState || dragState.el !== el) return;
        const afterSnap = captureSnapshot();
        const fromV = parseFloat(dragState.fromVal);
        const toV = parseFloat(el.value);
        const verb = toV > fromV ? 'Subiste' : (toV < fromV ? 'Bajaste' : 'Ajustaste');
        const act = `${verb} ${dragState.name}: ${fmtNum(fromV)} → ${fmtNum(toV)}`;
        const badge = dragState.name.split(' ')[0].toUpperCase().slice(0, 12);
        announceDiff(act, badge, dragState.snap, afterSnap, true);

        clearTimeout(dragTimer);
        dragTimer = setTimeout(() => {
          if (!dragState) return;
          const finalSnap = captureSnapshot();
          const fV = parseFloat(dragState.fromVal);
          const tV = parseFloat(dragState.el.value);
          if (fV !== tV) {
            const vb = tV > fV ? 'Subiste' : 'Bajaste';
            announceDiff(`${vb} ${dragState.name}: ${fmtNum(fV)} → ${fmtNum(tV)}`, badge, dragState.snap, finalSnap, false);
          }
          dragState = null;
        }, 180);
      });
    }, false);

    // Botones de escenarios, modos, PEEP rápido, fármacos, shunt, ejercicios
    let btnBeforeSnap = null;
    document.addEventListener('pointerdown', e => {
      const btn = e.target.closest('button');
      if (!btn || btn.closest('#vmfb-bar, #vmfb-popup')) return;
      btnBeforeSnap = captureSnapshot();
    }, true);

    document.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn || btn.closest('#vmfb-bar, #vmfb-popup')) return;
      if (/pausar|reanudar|animar|limpiar|cerrar|tema|☀|☾|^A\+*$|^10 s$|^16 s$|^20 s$|^24 s$/i.test(btn.textContent.trim())) return;
      const before = btnBeforeSnap;
      btnBeforeSnap = null;
      if (!before) return;
      requestAnimationFrame(() => {
        setTimeout(() => {
          const after = captureSnapshot();
          const txt = btn.textContent.trim().replace(/\s+/g, ' ').slice(0, 42);
          announceDiff(`Aplicaste: ${txt}`, 'ACCIÓN', before, after, false);
        }, 35);
      });
    }, false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
