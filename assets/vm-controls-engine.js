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
