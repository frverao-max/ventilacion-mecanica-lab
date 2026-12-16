/* =============================================================================
   VM CONTROLS ENGINE — 11 Redesigned Controls + Pergamino/Noche Sync + Acuarela Helper
   Pack: [braun, keypad, arc, fillbar, dualstep, segments, chips, jog, fader, drum, zones, day_night]
   Default control: ① Dial Braun | Default theme: ☀ Pergamino & Jade
   ============================================================================= */
(() => {
  'use strict';

  const CTRL_LIST = [
    ['braun',    '① Dial Braun'],
    ['keypad',   '② Botonera Rápida'],
    ['arc',      '③ Arco 180°'],
    ['fillbar',  '④ Barra Táctil'],
    ['dualstep', '⑤ Doble Paso (±±)'],
    ['segments', '⑥ Barras Segmentadas'],
    ['chips',    '⑦ Píldoras 1-Toque'],
    ['jog',      '⑧ Rueda PB-980'],
    ['fader',    '⑨ Fader Consola'],
    ['drum',     '⑩ Tambor Numérico'],
    ['zones',    '⑪ Zonas Clínicas']
  ];

  const VALID_CTRLS = new Set(CTRL_LIST.map(x => x[0]));
  const LS_CTRL = 'vm_ctrl_style_v1';
  const LS_THEME = 'vm_theme_mode_v1';

  let currentStyle = 'braun';
  try {
    const saved = localStorage.getItem(LS_CTRL);
    if (saved && VALID_CTRLS.has(saved)) currentStyle = saved;
  } catch {}

  const protoValDesc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  const registries = [];

  function isNight() {
    return document.documentElement.classList.contains('light');
  }

  // Expose live palette & Botanical Watercolor helper for Canvas renderers across all 4 simulators
  window.VM_THEME = {
    isNight,
    palette() {
      const n = isNight();
      return n ? {
        night: true,
        canvasBg: '#13120f',
        ink: '#efe9dc',
        muted: '#a69d8b',
        grid: 'rgba(239, 229, 208, 0.09)',
        jade: '#48b88c',
        teal: '#52b2cf',
        ochre: '#d9a44b',
        terra: '#e05c4d',
        lobeFillA: 'rgba(72, 184, 140, 0.16)',
        lobeFillB: 'rgba(82, 178, 207, 0.12)',
        lobeWarn: 'rgba(217, 164, 75, 0.24)',
        lobeErr: 'rgba(224, 92, 77, 0.28)',
        stroke: 'rgba(72, 184, 140, 0.72)',
        trachea: 'rgba(239, 229, 208, 0.72)'
      } : {
        night: false,
        canvasBg: '#faf4e6',
        ink: '#2b2419',
        muted: '#6c5e47',
        grid: 'rgba(108, 94, 71, 0.13)',
        jade: '#2c7a5b',
        teal: '#3b8ea5',
        ochre: '#c78b28',
        terra: '#cf5637',
        lobeFillA: 'rgba(44, 122, 91, 0.16)',
        lobeFillB: 'rgba(59, 142, 165, 0.13)',
        lobeWarn: 'rgba(199, 139, 40, 0.22)',
        lobeErr: 'rgba(207, 86, 55, 0.26)',
        stroke: 'rgba(44, 122, 91, 0.78)',
        trachea: 'rgba(43, 36, 25, 0.68)'
      };
    },
    drawWatercolorClusters(ctx, lx, cy, side, rx, ry, collapseFrac, stressFrac) {
      const p = window.VM_THEME.palette();
      ctx.save();
      for (let b = 0; b < 5; b++) {
        const by = cy - ry * 0.56 + b * ry * 0.29;
        const isBase = b >= 3 && collapseFrac > 0.25;
        const isTopStress = b <= 1 && stressFrac > 0.30;
        const col = isBase || isTopStress ? p.terra : (b === 2 && collapseFrac > 0.15 ? p.ochre : p.jade);

        // Delicate botanical bronchiole branch
        ctx.beginPath();
        ctx.moveTo(lx + side * rx * 0.10, cy - ry * 0.18);
        ctx.quadraticCurveTo(lx + side * rx * 0.48, by - 7, lx + side * rx * 0.80, by);
        ctx.strokeStyle = col;
        ctx.globalAlpha = p.night ? 0.52 : 0.44;
        ctx.lineWidth = 1.9;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Translucent layered watercolor alveolar blossoms
        for (let k = 0; k < 3; k++) {
          const cxA = lx + side * rx * (0.50 + k * 0.15);
          const cyA = by + (k - 1) * 8;
          const rad = isBase ? Math.max(3.6, 7.2 * (1 - collapseFrac * 0.5)) : (isTopStress ? 9.5 : 7.8);
          ctx.beginPath();
          ctx.arc(cxA, cyA, rad, 0, Math.PI * 2);
          ctx.fillStyle = col;
          ctx.globalAlpha = isBase ? 0.44 : (p.night ? 0.25 : 0.20);
          ctx.fill();
          ctx.strokeStyle = col;
          ctx.globalAlpha = p.night ? 0.62 : 0.50;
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
    const { input, host } = item;
    const m = getMeta(input);
    const style = currentStyle;
    host.dataset.ctrlMode = style;

    if (style === 'braun') {
      host.innerHTML = `<div class="vm-braun">
        <div class="vm-braun-svg" data-vm-drag="y"></div>
        <div class="vm-braun-side">
          <span class="vm-braun-hint">${m.fmt(m.min)}–${m.fmt(m.max)}</span>
          <div class="vm-step-pair">
            <button type="button" class="vm-st-btn" data-vm-step="-1" aria-label="Disminuir">−</button>
            <button type="button" class="vm-st-btn" data-vm-step="1" aria-label="Aumentar">+</button>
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
    } else if (style === 'fillbar') {
      host.innerHTML = `<div class="vm-fillbar" data-vm-bar>
        <div class="vm-fillbar-in" data-vm-fill></div>
        <div class="vm-fillbar-txt"><span>${m.fmt(m.min)}</span><span data-vm-val>${m.fmt(m.val)}</span><span>${m.fmt(m.max)}</span></div>
      </div>`;
    } else if (style === 'dualstep') {
      const coarse = Math.max(2, Math.round(((m.max - m.min) / m.step) / 6));
      const cStep = Number((coarse * m.step).toFixed(m.dec));
      host.innerHTML = `<div class="vm-dualstep">
        <button type="button" class="vm-st-btn wide" data-vm-step="${-coarse}">−${m.fmt(cStep)}</button>
        <button type="button" class="vm-st-btn" data-vm-step="-1">−</button>
        <span class="vm-keypad-val" data-vm-val>${m.fmt(m.val)}</span>
        <button type="button" class="vm-st-btn" data-vm-step="1">+</button>
        <button type="button" class="vm-st-btn wide" data-vm-step="${coarse}">+${m.fmt(cStep)}</button>
      </div>`;
    } else if (style === 'segments') {
      host.innerHTML = `<div class="vm-segs">${Array.from({ length: 10 }, (_, i) => `<div class="vm-seg-c" data-vm-seg="${i}"></div>`).join('')}</div>`;
    } else if (style === 'chips') {
      const cs = [0, 0.25, 0.5, 0.75, 1].map(p => snap(m, m.min + p * (m.max - m.min)));
      host.innerHTML = `<div class="vm-chips">${cs.map(v => `<button type="button" class="vm-q-btn" data-vm-set="${v}">${m.fmt(v)}</button>`).join('')}</div>`;
    } else if (style === 'jog') {
      host.innerHTML = `<div class="vm-jog-wrap">
        <button type="button" class="vm-st-btn" data-vm-step="-1">−</button>
        <div class="vm-jog" data-vm-drag="x"><div class="vm-jog-ticks" data-vm-jogt></div><div class="vm-jog-pin"></div></div>
        <button type="button" class="vm-st-btn" data-vm-step="1">+</button>
      </div>`;
    } else if (style === 'fader') {
      host.innerHTML = `<div class="vm-fader-wrap">
        <button type="button" class="vm-st-btn" data-vm-step="-1">−</button>
        <div class="vm-fader-track" data-vm-bar><div class="vm-fader-fill" data-vm-fill></div><div class="vm-fader-thumb" data-vm-thumb></div></div>
        <button type="button" class="vm-st-btn" data-vm-step="1">+</button>
      </div>`;
    } else if (style === 'drum') {
      host.innerHTML = `<div class="vm-drum">
        <button type="button" class="vm-st-btn" data-vm-step="-1">▼</button>
        <div class="vm-drum-win" data-vm-drag="y">
          <span class="vm-drum-g" data-vm-lo></span>
          <span class="vm-drum-now" data-vm-val>${m.fmt(m.val)}</span>
          <span class="vm-drum-g" data-vm-hi></span>
        </div>
        <button type="button" class="vm-st-btn" data-vm-step="1">▲</button>
      </div>`;
    } else if (style === 'zones') {
      const zs = [
        [0.12, 'Bajo', 'ok'],
        [0.42, 'Medio', 'ok'],
        [0.72, 'Alto', 'warn'],
        [0.94, 'Máx', 'err']
      ];
      host.innerHTML = `<div class="vm-zones">${zs.map(([p, lbl, z]) => {
        const v = snap(m, m.min + p * (m.max - m.min));
        return `<button type="button" class="vm-z-btn" data-vm-set="${v}" data-z="${z}">${lbl} ${m.fmt(v)}</button>`;
      }).join('')}</div>`;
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
        const idx = Number(cell.dataset.vmSeg);
        commitValue(input, m.min + (idx / 9) * (m.max - m.min), item);
      });
    });

    host.querySelectorAll('[data-vm-drag]').forEach(el => {
      const axis = el.dataset.vmDrag;
      let dragging = false, start = 0, acc = 0;
      el.addEventListener('pointerdown', e => {
        dragging = true;
        start = axis === 'x' ? e.clientX : e.clientY;
        acc = 0;
        if (el.setPointerCapture) try { el.setPointerCapture(e.pointerId); } catch {}
      });
      const onMove = e => {
        if (!dragging) return;
        const pos = axis === 'x' ? e.clientX : e.clientY;
        acc += axis === 'x' ? (pos - start) : (start - pos);
        start = pos;
        const pxPerStep = 8;
        while (Math.abs(acc) >= pxPerStep) {
          const m = getMeta(input);
          commitValue(input, m.val + (acc > 0 ? m.step : -m.step), item);
          acc += acc > 0 ? -pxPerStep : pxPerStep;
        }
      };
      const onUp = () => { dragging = false; };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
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
        down = true;
        setFromX(e.clientX);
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
    const border = cssVar('--border', '#d6c5a5');
    const card = cssVar('--card', '#fffcf4');

    host.querySelectorAll('[data-vm-val]').forEach(el => { el.textContent = m.fmt(m.val); });

    if (style === 'braun') {
      const el = host.querySelector('.vm-braun-svg');
      if (el) {
        const r = 21, cx = 27, cy = 27, circ = 2 * Math.PI * r, sweep = circ * 0.75;
        const dash = sweep * m.f, deg = -135 + m.f * 270, rad = (deg - 90) * Math.PI / 180;
        const kx = cx + 13 * Math.cos(rad), ky = cy + 13 * Math.sin(rad);
        el.innerHTML = `<svg viewBox="0 0 54 54">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${border}" stroke-width="4.2" stroke-dasharray="${sweep.toFixed(1)} ${circ.toFixed(1)}" stroke-linecap="round" transform="rotate(135 ${cx} ${cy})"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${primary}" stroke-width="4.2" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" stroke-linecap="round" transform="rotate(135 ${cx} ${cy})"/>
          <circle cx="${cx}" cy="${cy}" r="15.5" fill="${card}" stroke="${border}" stroke-width="1.2"/>
          <circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="2.1" fill="${primary}"/>
        </svg><div class="vm-braun-center">${m.fmt(m.val)}</div>`;
      }
    } else if (style === 'arc') {
      const el = host.querySelector('.vm-arc-svg');
      if (el) {
        const r = 30, cx = 39, cy = 38, semi = Math.PI * r;
        el.innerHTML = `<svg viewBox="0 0 78 46">
          <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${border}" stroke-width="6" stroke-linecap="round"/>
          <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${primary}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(semi * m.f).toFixed(1)} ${semi.toFixed(1)}"/>
        </svg><div class="vm-arc-val">${m.fmt(m.val)}</div>`;
      }
    } else if (style === 'fillbar' || style === 'fader') {
      const fill = host.querySelector('[data-vm-fill]');
      if (fill) fill.style.width = `${pct}%`;
      const thumb = host.querySelector('[data-vm-thumb]');
      if (thumb) thumb.style.left = `${Math.max(5, Math.min(95, pct))}%`;
    } else if (style === 'segments') {
      const litN = Math.max(1, Math.round(m.f * 10));
      host.querySelectorAll('[data-vm-seg]').forEach(cell => {
        const idx = Number(cell.dataset.vmSeg);
        cell.className = 'vm-seg-c' + (idx < litN ? (idx >= 8 ? ' lit err' : (idx >= 6 ? ' lit warn' : ' lit')) : '');
      });
    } else if (style === 'jog') {
      const jt = host.querySelector('[data-vm-jogt]');
      if (jt) jt.style.backgroundPosition = `${Math.round(m.f * 96)}px 0`;
    } else if (style === 'drum') {
      const loEl = host.querySelector('[data-vm-lo]');
      const hiEl = host.querySelector('[data-vm-hi]');
      if (loEl) loEl.textContent = m.val <= m.min ? '·' : m.fmt(snap(m, m.val - m.step));
      if (hiEl) hiEl.textContent = m.val >= m.max ? '·' : m.fmt(snap(m, m.val + m.step));
    } else if (style === 'keypad' || style === 'chips' || style === 'zones') {
      let bestBtn = null, bestDiff = Infinity;
      host.querySelectorAll('[data-vm-set]').forEach(btn => {
        const diff = Math.abs(Number(btn.dataset.vmSet) - m.val);
        if (diff < bestDiff) { bestDiff = diff; bestBtn = btn; }
        btn.dataset.active = 'false';
      });
      if (bestBtn && (style === 'zones' || bestDiff <= m.step * 1.1)) {
        bestBtn.dataset.active = 'true';
      }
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

    const item = { input, host };
    registries.push(item);

    // Intercept programmatic value updates (e.g. Clinical Presets / Reset buttons!)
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
    btn.textContent = night ? '☀ Pergamino' : '☾ Noche';
    btn.title = night ? 'Cambiar a modo Día (Pergamino & Jade)' : 'Cambiar a modo Noche (Noche Cálida & Menta)';
    try { localStorage.setItem(LS_THEME, night ? 'night' : 'parchment'); } catch {}
  }

  function injectHeaderSwitcher() {
    const btnTheme = document.getElementById('btn-theme');
    if (!btnTheme || document.getElementById('vm-ctrl-select')) return;

    // Restore persisted theme mode (default Pergamino & Jade)
    try {
      const savedTheme = localStorage.getItem(LS_THEME);
      if (savedTheme === 'night') document.documentElement.classList.add('light');
      else document.documentElement.classList.remove('light');
    } catch {}

    const wrap = document.createElement('label');
    wrap.className = 'vm-ctrl-picker';
    wrap.title = 'Cambiar estilo de controles interactivos';
    wrap.innerHTML = `<span>🎛</span><select id="vm-ctrl-select" aria-label="Tipo de controles">${CTRL_LIST.map(([id, lbl]) => `<option value="${id}"${id === currentStyle ? ' selected' : ''}>${lbl}</option>`).join('')}</select>`;
    btnTheme.insertAdjacentElement('beforebegin', wrap);

    wrap.querySelector('select').addEventListener('change', e => setControlStyle(e.target.value));
    btnTheme.addEventListener('click', () => {
      setTimeout(() => {
        syncThemeButton();
        registries.forEach(updateWidget);
        window.dispatchEvent(new Event('themechange'));
      }, 0);
    });
    syncThemeButton();
  }

  function boot() {
    injectHeaderSwitcher();
    document.querySelectorAll('input[type="range"]').forEach(enhanceRange);
    window.addEventListener('themechange', () => {
      syncThemeButton();
      registries.forEach(updateWidget);
    });
    // Trigger one redraw after fonts & theme settle
    setTimeout(() => window.dispatchEvent(new Event('themechange')), 60);
  }

  window.VM_CONTROLS = { setStyle: setControlStyle, list: CTRL_LIST, refresh: () => registries.forEach(updateWidget) };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
