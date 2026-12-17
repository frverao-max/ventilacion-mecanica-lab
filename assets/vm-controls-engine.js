/* =============================================================================
   VM CONTROLS & PERSONALIZATION STUDIO ENGINE v3.0
   - 8 Color Palettes (works on General + PB-980 + APRV Pro/Básico/Monitor/Beca/Atlas)
   - 6 Curated Typography Pairs (auto-loads Google Fonts)
   - 4 Layout-Locked Text Sizes (A-, A, A+, A++)
   - 10 Visually Attractive Interactive Controls
   - 1 Compact "🎨 Personalizar" Button -> Sleek Popover (zero header bloat)
   - Global auto-dismiss of #hover-popover on pointerdown/input over controls
   ============================================================================= */
(() => {
  'use strict';

  const STYLE_LIST = [
    { id: 'linen_jade',     label: '★ Lino & Jade',        dots: ['#f3ede4', '#2c7a5b', '#c78b28'], dark: false },
    { id: 'uci_grafito',    label: 'Monitor UCI Grafito',  dots: ['#060709', '#2dd4bf', '#f59e0b'], dark: true  },
    { id: 'parchment_jade', label: 'Pergamino & Jade',     dots: ['#f6efe0', '#2c7a5b', '#3b8ea5'], dark: false },
    { id: 'warm_night',     label: 'Noche Cálida & Menta', dots: ['#171612', '#48b88c', '#d9a44b'], dark: true  },
    { id: 'grafito_comic',  label: 'Grafito & Tinta',      dots: ['#28303b', '#f6c84c', '#54e3e0'], dark: true  },
    { id: 'grafito_boceto', label: 'Grafito Boceto',       dots: ['#ece5d6', '#1e526b', '#c74a34'], dark: false },
    { id: 'nordic_cobalt',  label: 'Nórdico Cobalto',      dots: ['#edf2f7', '#1d4ed8', '#059669'], dark: false },
    { id: 'obsidian_amber', label: 'Obsidiana & Ámbar',    dots: ['#0c0b09', '#f59e0b', '#2dd4bf'], dark: true  }
  ];
  const DARK_STYLES = new Set(STYLE_LIST.filter(s => s.dark).map(s => s.id));
  const VALID_STYLES = new Set(STYLE_LIST.map(s => s.id));

  const FONT_LIST = [
    { id: 'editorial_barlow',  name: 'Fraunces + Barlow',    sub: 'Editorial cálida',     sample: "'Fraunces', serif" },
    { id: 'modern_outfit',     name: 'Outfit + Jakarta',     sub: 'Moderna limpia',       sample: "'Outfit', sans-serif" },
    { id: 'clinical_inter',    name: 'Inter + JetBrains',    sub: 'Monitor clínico',      sample: "'Inter', sans-serif" },
    { id: 'humanist_source',   name: 'Lora + Source Sans',   sub: 'Lectura prolongada',   sample: "'Lora', serif" },
    { id: 'condensed_tech',    name: 'Barlow Condensed',     sub: 'Técnica / HUD',        sample: "'Barlow Condensed', sans-serif" },
    { id: 'accessible_lexend', name: 'Lexend + IBM Mono',    sub: 'Alta legibilidad',     sample: "'Lexend', sans-serif" }
  ];
  const VALID_FONTS = new Set(FONT_LIST.map(f => f.id));

  const FS_LIST = [
    { id: 'sm', label: 'A−' },
    { id: 'md', label: 'A' },
    { id: 'lg', label: 'A+' },
    { id: 'xl', label: 'A++' }
  ];
  const VALID_FS = new Set(FS_LIST.map(f => f.id));

  const CTRL_LIST = [
    ['fillbar',     '▬ Barra Táctil Directa'],
    ['fader',       '🎚 Fader Consola UCI'],
    ['ledbar',      '▮ Medidor LED 12 Barras'],
    ['braun',       '◎ Dial Braun Minimal'],
    ['arc',         '◔ Arco 180° Cockpit'],
    ['jogwheel',    '☸ Rueda Jog Giratoria'],
    ['dualstep',    '⇄ Dual Fino/Grueso (±5/±1)'],
    ['keypad',      '⌨ Botonera Rápida'],
    ['chips',       '◉ Píldoras 1-Toque'],
    ['grafito_mix', '⚡ Mix Grafito (Cómic)']
  ];
  const VALID_CTRLS = new Set(CTRL_LIST.map(x => x[0]));

  const LS_STYLE = 'vm_visual_style_v2';
  const LS_FONT  = 'vm_font_pair_v1';
  const LS_FS    = 'vm_font_size';
  const LS_CTRL  = 'vm_ctrl_style_v3';

  const pageDefaultStyle = document.documentElement.dataset.vmDefault;
  let currentVisual = (pageDefaultStyle && VALID_STYLES.has(pageDefaultStyle)) ? pageDefaultStyle : 'linen_jade';
  let lastLightVisual = DARK_STYLES.has(currentVisual) ? 'linen_jade' : currentVisual;
  let currentFont = DARK_STYLES.has(currentVisual) ? 'modern_outfit' : 'editorial_barlow';
  let currentFs = 'md';
  let currentStyle = 'fillbar';

  try {
    const sv = localStorage.getItem(LS_STYLE);
    if (sv && VALID_STYLES.has(sv)) currentVisual = sv;
    const sf = localStorage.getItem(LS_FONT);
    if (sf && VALID_FONTS.has(sf)) currentFont = sf;
    const sfs = localStorage.getItem(LS_FS);
    if (sfs && VALID_FS.has(sfs)) currentFs = sfs;
    const sc = localStorage.getItem(LS_CTRL);
    if (sc && VALID_CTRLS.has(sc)) currentStyle = sc;
  } catch {}

  const protoValDesc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  const registries = [];

  function ensureGoogleFonts() {
    if (document.getElementById('vm-studio-fonts')) return;
    const link = document.createElement('link');
    link.id = 'vm-studio-fonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,700;1,800&family=Barlow:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&family=IBM+Plex+Mono:wght@500;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&family=Lexend:wght@400;600;700&family=Lora:wght@600;700&family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;600;700&family=Source+Sans+3:wght@400;600;700&display=swap';
    document.head.appendChild(link);
  }

  function isNight() {
    return DARK_STYLES.has(currentVisual) || document.documentElement.classList.contains('light');
  }

  function dismissHoverPopovers() {
    const hp = document.getElementById('hover-popover');
    if (hp) {
      hp.classList.add('hidden');
      hp.classList.remove('show');
    }
    const tp = document.getElementById('tip-pop');
    if (tp) {
      tp.classList.add('hidden');
      tp.classList.remove('show');
    }
  }

  window.VM_THEME = {
    isNight,
    palette() {
      const n = isNight();
      const comic = currentVisual === 'grafito_comic';
      const uci = currentVisual === 'uci_grafito';
      const amb = currentVisual === 'obsidian_amber';
      if (comic) return {
        night: true, canvasBg: '#1a1d2b', ink: '#f8fafc', muted: '#c4d0de',
        grid: 'rgba(84, 227, 224, 0.11)', jade: '#54e3e0', teal: '#54e3e0', ochre: '#f6c84c', terra: '#ef685a',
        stroke: 'rgba(84, 227, 224, 0.85)', trachea: 'rgba(248, 250, 252, 0.80)'
      };
      if (uci) return {
        night: true, canvasBg: '#080a0e', ink: '#f1f5f9', muted: '#94a3b8',
        grid: 'rgba(148, 163, 184, 0.11)', jade: '#2dd4bf', teal: '#38bdf8', ochre: '#f59e0b', terra: '#f87171',
        stroke: 'rgba(45, 212, 191, 0.84)', trachea: 'rgba(241, 245, 249, 0.75)'
      };
      if (amb) return {
        night: true, canvasBg: '#090807', ink: '#faf6ee', muted: '#a89f91',
        grid: 'rgba(245, 158, 11, 0.10)', jade: '#34d399', teal: '#2dd4bf', ochre: '#f59e0b', terra: '#fb7185',
        stroke: 'rgba(245, 158, 11, 0.84)', trachea: 'rgba(250, 246, 238, 0.74)'
      };
      if (n) return {
        night: true, canvasBg: '#13120f', ink: '#ffffff', muted: '#b2bcc9',
        grid: 'rgba(239, 229, 208, 0.09)', jade: '#48b88c', teal: '#52b2cf', ochre: '#d9a44b', terra: '#e05c4d',
        stroke: 'rgba(72, 184, 140, 0.76)', trachea: 'rgba(239, 229, 208, 0.72)'
      };
      if (currentVisual === 'nordic_cobalt') return {
        night: false, canvasBg: '#f8fafc', ink: '#0f172a', muted: '#475569',
        grid: 'rgba(15, 23, 42, 0.09)', jade: '#059669', teal: '#1d4ed8', ochre: '#d97706', terra: '#dc2626',
        stroke: 'rgba(29, 78, 216, 0.80)', trachea: 'rgba(15, 23, 42, 0.68)'
      };
      return {
        night: false, canvasBg: '#f7f3eb', ink: '#111418', muted: '#4b5563',
        grid: 'rgba(90, 78, 62, 0.12)', jade: '#2c7a5b', teal: '#3b8ea5', ochre: '#c78b28', terra: '#cf5637',
        stroke: 'rgba(44, 122, 91, 0.80)', trachea: 'rgba(17, 20, 24, 0.70)'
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
    dismissHoverPopovers();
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
    } else if (style === 'fader') {
      host.innerHTML = `<div class="vm-fader-wrap">
        <button type="button" class="vm-st-btn" data-vm-step="-1">−</button>
        <div class="vm-fader-track" data-vm-bar>
          <div class="vm-fader-groove"><div class="vm-fader-glow" data-vm-fill></div></div>
          <div class="vm-fader-cap" data-vm-thumb></div>
        </div>
        <button type="button" class="vm-st-btn" data-vm-step="1">+</button>
        <span class="vm-fader-val" data-vm-val>${m.fmt(m.val)}</span>
      </div>`;
    } else if (style === 'ledbar') {
      host.innerHTML = `<div class="vm-ledbar">
        <button type="button" class="vm-st-btn" data-vm-step="-1">−</button>
        <div class="vm-led-grid" data-vm-bar>${Array.from({ length: 12 }, (_, i) => `<div class="vm-led-seg" data-vm-led="${i}"></div>`).join('')}</div>
        <button type="button" class="vm-st-btn" data-vm-step="1">+</button>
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
    } else if (style === 'jogwheel') {
      host.innerHTML = `<div class="vm-jog">
        <div class="vm-jog-wheel" data-vm-drag="y"></div>
        <div class="vm-jog-readout">
          <span class="vm-jog-num" data-vm-val>${m.fmt(m.val)}</span>
          <span class="vm-jog-sub">Arrastra ↑↓ o scroll (${m.fmt(m.min)}–${m.fmt(m.max)})</span>
        </div>
        <div class="vm-step-pair">
          <button type="button" class="vm-st-btn" data-vm-step="-1">−</button>
          <button type="button" class="vm-st-btn" data-vm-step="1">+</button>
        </div>
      </div>`;
    } else if (style === 'dualstep') {
      host.innerHTML = `<div class="vm-dual">
        <div class="vm-dual-row">
          <button type="button" class="vm-dual-btn big" data-vm-step="-5" title="Paso grueso −5">−5</button>
          <button type="button" class="vm-dual-btn" data-vm-step="-1" title="Paso fino −1">−1</button>
          <div class="vm-dual-bar" data-vm-bar>
            <div class="vm-dual-fill" data-vm-fill></div>
            <span class="vm-dual-val" data-vm-val>${m.fmt(m.val)}</span>
          </div>
          <button type="button" class="vm-dual-btn" data-vm-step="1" title="Paso fino +1">+1</button>
          <button type="button" class="vm-dual-btn big" data-vm-step="5" title="Paso grueso +5">+5</button>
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
    } else if (style === 'chips') {
      const cs = [0, 0.25, 0.5, 0.75, 1].map(p => snap(m, m.min + p * (m.max - m.min)));
      host.innerHTML = `<div class="vm-chips">${cs.map(v => `<button type="button" class="vm-q-btn" data-vm-set="${v}">${m.fmt(v)}</button>`).join('')}</div>`;
    } else if (style === 'grafito_mix') {
      const variant = idx % 3;
      if (variant === 0) {
        host.innerHTML = `<div class="vm-braun" style="border:2px solid #0d1014;box-shadow:2px 2px 0 #0d1014">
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
        dismissHoverPopovers();
        dragging = true; start = e.clientY; acc = 0;
        if (el.setPointerCapture) try { el.setPointerCapture(e.pointerId); } catch {}
      });
      window.addEventListener('pointermove', e => {
        if (!dragging) return;
        acc += (start - e.clientY); start = e.clientY;
        while (Math.abs(acc) >= 7) {
          const m = getMeta(input);
          commitValue(input, m.val + (acc > 0 ? m.step : -m.step), item);
          acc += acc > 0 ? -7 : 7;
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
        dismissHoverPopovers();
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
    const fg = cssVar('--foreground', '#111418');

    host.querySelectorAll('[data-vm-val]').forEach(el => { el.textContent = m.fmt(m.val); });

    if (style === 'fillbar' || style === 'dualstep') {
      const fill = host.querySelector('[data-vm-fill]');
      if (fill) fill.style.width = `${pct}%`;
    } else if (style === 'fader') {
      const fill = host.querySelector('[data-vm-fill]');
      const thumb = host.querySelector('[data-vm-thumb]');
      if (fill) fill.style.width = `${pct}%`;
      if (thumb) thumb.style.left = `${Math.max(6, Math.min(94, pct))}%`;
    } else if (style === 'ledbar') {
      const litN = Math.max(1, Math.round(m.f * 12));
      host.querySelectorAll('[data-vm-led]').forEach(seg => {
        const i = Number(seg.dataset.vmLed);
        seg.className = 'vm-led-seg' + (i < litN ? (i >= 9 ? ' lit-err' : (i >= 6 ? ' lit-warn' : ' lit-ok')) : '');
      });
    } else if (style === 'braun') {
      const el = host.querySelector('.vm-braun-svg');
      if (el) {
        const r = 19, cx = 24, cy = 24, circ = 2 * Math.PI * r, sweep = circ * 0.75;
        const dash = sweep * m.f, deg = -135 + m.f * 270, rad = (deg - 90) * Math.PI / 180;
        const kx = cx + 11.5 * Math.cos(rad), ky = cy + 11.5 * Math.sin(rad);
        el.innerHTML = `<svg viewBox="0 0 48 48">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${border}" stroke-width="4" stroke-dasharray="${sweep.toFixed(1)} ${circ.toFixed(1)}" stroke-linecap="round" transform="rotate(135 ${cx} ${cy})"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${primary}" stroke-width="4" stroke-dasharray="${dash.toFixed(1)} ${circ.toFixed(1)}" stroke-linecap="round" transform="rotate(135 ${cx} ${cy})"/>
          <circle cx="${cx}" cy="${cy}" r="13.5" fill="${card}" stroke="${border}" stroke-width="1.3"/>
          <circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="2.2" fill="${primary}"/>
        </svg><div class="vm-braun-center">${m.fmt(m.val)}</div>`;
      }
    } else if (style === 'jogwheel') {
      const el = host.querySelector('.vm-jog-wheel');
      if (el) {
        const cx = 23, cy = 23, rot = m.f * 300;
        let ticks = '';
        for (let i = 0; i < 12; i++) {
          const a = (i * 30 + rot) * Math.PI / 180;
          const x1 = cx + 16.5 * Math.cos(a), y1 = cy + 16.5 * Math.sin(a);
          const x2 = cx + 20.5 * Math.cos(a), y2 = cy + 20.5 * Math.sin(a);
          ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${i === 0 ? primary : border}" stroke-width="${i === 0 ? 2.8 : 1.5}" stroke-linecap="round"/>`;
        }
        const pa = (rot - 90) * Math.PI / 180;
        const px = cx + 10.5 * Math.cos(pa), py = cy + 10.5 * Math.sin(pa);
        el.innerHTML = `<svg viewBox="0 0 46 46">
          <circle cx="${cx}" cy="${cy}" r="21" fill="${card}" stroke="${primary}" stroke-width="1.6"/>
          ${ticks}
          <circle cx="${cx}" cy="${cy}" r="14" fill="none" stroke="${border}" stroke-width="1"/>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.2" fill="${primary}" stroke="${fg}" stroke-width="0.6"/>
        </svg>`;
      }
    } else if (style === 'arc') {
      const el = host.querySelector('.vm-arc-svg');
      if (el) {
        const r = 28, cx = 37, cy = 35, semi = Math.PI * r;
        el.innerHTML = `<svg viewBox="0 0 74 42">
          <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${border}" stroke-width="6" stroke-linecap="round"/>
          <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="${primary}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(semi * m.f).toFixed(1)} ${semi.toFixed(1)}"/>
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
        const cx = 24, cy = 24, R = 20, N = 8, startDeg = -130, sweepDeg = 260;
        const pt = (r, d) => { const a = (d - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
        let segs = '';
        for (let i = 0; i < N; i++) {
          const a0 = startDeg + (i / N) * sweepDeg + 2, a1 = startDeg + ((i + 1) / N) * sweepDeg - 2;
          const lit = (i + 0.5) / N <= m.f + 0.04;
          const col = !lit ? '#2c3542' : (i >= 6 ? '#ef685a' : (i >= 4 ? '#f6a43c' : '#f6c84c'));
          const [x1,y1] = pt(R, a0), [x2,y2] = pt(R, a1), [x3,y3] = pt(R - 5, a1), [x4,y4] = pt(R - 5, a0);
          segs += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${R},${R} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)} L${x3.toFixed(1)},${y3.toFixed(1)} A${R-5},${R-5} 0 0 0 ${x4.toFixed(1)},${y4.toFixed(1)} Z" fill="${col}" stroke="#0d1014" stroke-width="1.2"/>`;
        }
        const nd = startDeg + m.f * sweepDeg, [nx, ny] = pt(12, nd);
        dial.innerHTML = `<svg viewBox="0 0 48 48">${segs}<circle cx="${cx}" cy="${cy}" r="11.5" fill="#6d7b8c" stroke="#0d1014" stroke-width="1.6"/><line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#ef685a" stroke-width="2.4" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="2.6" fill="#e5edf5" stroke="#0d1014" stroke-width="1.2"/></svg>`;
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

  function syncPanelActiveStates() {
    const panel = document.getElementById('vm-pers-panel');
    if (!panel) return;
    panel.querySelectorAll('[data-vmp-style]').forEach(b => { b.dataset.active = b.dataset.vmpStyle === currentVisual ? 'true' : 'false'; });
    panel.querySelectorAll('[data-vmp-font]').forEach(b => { b.dataset.active = b.dataset.vmpFont === currentFont ? 'true' : 'false'; });
    panel.querySelectorAll('[data-vmp-fs]').forEach(b => { b.dataset.active = b.dataset.vmpFs === currentFs ? 'true' : 'false'; });
    panel.querySelectorAll('[data-vmp-ctrl]').forEach(b => { b.dataset.active = b.dataset.vmpCtrl === currentStyle ? 'true' : 'false'; });
  }

  function setVisualStyle(styleId, emit = true) {
    if (!VALID_STYLES.has(styleId)) return;
    currentVisual = styleId;
    if (!DARK_STYLES.has(styleId)) lastLightVisual = styleId;
    document.documentElement.dataset.vmStyle = styleId;
    document.documentElement.classList.toggle('light', DARK_STYLES.has(styleId));
    // Also sync APRV Beca / Atlas theme attribute if present
    document.documentElement.dataset.theme = DARK_STYLES.has(styleId) ? 'grafito' : 'parchment';
    try { localStorage.setItem(LS_STYLE, styleId); } catch {}
    syncThemeButton();
    syncPanelActiveStates();
    registries.forEach(updateWidget);
    if (emit) window.dispatchEvent(new Event('themechange'));
  }

  function setFontPair(fontId) {
    if (!VALID_FONTS.has(fontId)) return;
    currentFont = fontId;
    document.documentElement.dataset.vmFont = fontId;
    try { localStorage.setItem(LS_FONT, fontId); } catch {}
    syncPanelActiveStates();
  }

  function setFontSize(fsId) {
    if (!VALID_FS.has(fsId)) return;
    currentFs = fsId;
    document.documentElement.dataset.vmFs = fsId;
    document.documentElement.classList.remove('fs-lg', 'fs-xl');
    if (fsId === 'lg') document.documentElement.classList.add('fs-lg');
    else if (fsId === 'xl') document.documentElement.classList.add('fs-xl');
    document.querySelectorAll('.fs-btn').forEach(b => { b.dataset.active = b.dataset.fs === fsId ? 'true' : 'false'; });
    try { localStorage.setItem(LS_FS, fsId); } catch {}
    syncPanelActiveStates();
    window.dispatchEvent(new Event('resize'));
  }

  function setControlStyle(style) {
    if (!VALID_CTRLS.has(style)) return;
    currentStyle = style;
    try { localStorage.setItem(LS_CTRL, style); } catch {}
    registries.forEach(item => buildMarkup(item));
    syncPanelActiveStates();
  }

  function syncThemeButton() {
    const btn = document.getElementById('btn-theme');
    if (!btn) return;
    const night = isNight();
    btn.textContent = night ? '☀ Día' : '☾ Noche';
    btn.title = night ? 'Cambiar a modo Día' : 'Cambiar a modo Noche';
  }

  function buildPersonalizationPanel(triggerBtn) {
    if (document.getElementById('vm-pers-panel')) return;
    const panel = document.createElement('div');
    panel.id = 'vm-pers-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Estudio de Personalización');
    panel.innerHTML = `
      <div class="vmp-head">
        <span class="vmp-title">🎨 Estudio de Personalización</span>
        <button type="button" class="vmp-close" id="vmp-close" aria-label="Cerrar">✕</button>
      </div>

      <div>
        <div class="vmp-sec-lbl"><span>1. Paleta y Colores (8 temas)</span></div>
        <div class="vmp-swatches">
          ${STYLE_LIST.map(s => `<button type="button" class="vmp-swatch" data-vmp-style="${s.id}" data-active="${s.id === currentVisual}">
            <span class="vmp-dots">${s.dots.map(c => `<span class="vmp-dot" style="background:${c}"></span>`).join('')}</span>
            <span>${s.label}</span>
          </button>`).join('')}
        </div>
      </div>

      <div>
        <div class="vmp-sec-lbl"><span>2. Tipografía (6 pares de letras)</span></div>
        <div class="vmp-fonts">
          ${FONT_LIST.map(f => `<button type="button" class="vmp-font-btn" data-vmp-font="${f.id}" data-active="${f.id === currentFont}">
            <span class="vmp-font-name" style="font-family:${f.sample}">${f.name}</span>
            <span class="vmp-font-sub">${f.sub}</span>
          </button>`).join('')}
        </div>
      </div>

      <div>
        <div class="vmp-sec-lbl"><span>3. Tamaño de Letra (sin desordenar recuadros)</span></div>
        <div class="vmp-fs-row">
          ${FS_LIST.map(f => `<button type="button" class="vmp-fs-btn" data-vmp-fs="${f.id}" data-active="${f.id === currentFs}">${f.label}</button>`).join('')}
        </div>
      </div>

      <div>
        <div class="vmp-sec-lbl"><span>4. Estilo de Controles (10 diseños interactivos)</span></div>
        <div class="vmp-ctrls">
          ${CTRL_LIST.map(([id, lbl]) => `<button type="button" class="vmp-ctrl-btn" data-vmp-ctrl="${id}" data-active="${id === currentStyle}">${lbl}</button>`).join('')}
        </div>
      </div>
    `;
    document.body.appendChild(panel);

    const closePanel = () => {
      panel.classList.remove('open');
      triggerBtn.setAttribute('aria-expanded', 'false');
    };
    triggerBtn.addEventListener('click', e => {
      e.stopPropagation();
      dismissHoverPopovers();
      const willOpen = !panel.classList.contains('open');
      panel.classList.toggle('open', willOpen);
      triggerBtn.setAttribute('aria-expanded', String(willOpen));
      if (willOpen) {
        const r = triggerBtn.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.5) {
          panel.style.top = 'auto';
          panel.style.bottom = `${Math.max(14, window.innerHeight - r.top + 8)}px`;
          panel.style.left = `${Math.max(12, r.left)}px`;
          panel.style.right = 'auto';
        } else {
          panel.style.bottom = 'auto';
          panel.style.left = 'auto';
          panel.style.right = '14px';
          panel.style.top = `${Math.min(window.innerHeight - 120, Math.max(10, r.bottom + 8))}px`;
        }
      }
    });
    panel.querySelector('#vmp-close').addEventListener('click', closePanel);
    panel.addEventListener('click', e => e.stopPropagation());
    document.addEventListener('click', closePanel);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });

    panel.querySelectorAll('[data-vmp-style]').forEach(b => b.addEventListener('click', () => setVisualStyle(b.dataset.vmpStyle, true)));
    panel.querySelectorAll('[data-vmp-font]').forEach(b => b.addEventListener('click', () => setFontPair(b.dataset.vmpFont)));
    panel.querySelectorAll('[data-vmp-fs]').forEach(b => b.addEventListener('click', () => setFontSize(b.dataset.vmpFs)));
    panel.querySelectorAll('[data-vmp-ctrl]').forEach(b => b.addEventListener('click', () => setControlStyle(b.dataset.vmpCtrl)));

    const resetVisWrap = document.createElement('div');
    resetVisWrap.style.cssText = 'margin-top:8px;padding-top:8px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;';
    resetVisWrap.innerHTML = '<button type="button" id="vmp-reset-visual" class="vm-pers-btn vm-reset-btn" style="font-size:0.7rem !important;">↺ Restablecer estética</button>';
    panel.appendChild(resetVisWrap);
    resetVisWrap.querySelector('#vmp-reset-visual')?.addEventListener('click', () => {
      setVisualStyle('linen_jade', true);
      setFontPair('editorial');
      setFontSize('md');
      setControlStyle('fillbar');
    });
  }

  let baselineInputs = [];
  let baselineActiveBtns = [];
  let baselineCaptured = false;

  function isClinicalControl(el) {
    if (!el || el.disabled) return false;
    if (el.closest('#vm-pers-panel, #vcs-modal-backdrop, #vcs-async-dock, #vcs-bezel')) return false;
    if (el.id === 'sel-gas-color' || el.id === 'nav-search') return false;
    return true;
  }

  function captureVariableBaseline() {
    if (baselineCaptured) return;
    baselineCaptured = true;
    baselineInputs = [];
    document.querySelectorAll('input[type="range"], input[type="number"], input[type="checkbox"], select').forEach(el => {
      if (!isClinicalControl(el)) return;
      baselineInputs.push({
        el,
        type: el.type || el.tagName.toLowerCase(),
        val: el.value,
        checked: !!el.checked
      });
    });
    baselineActiveBtns = [];
    document.querySelectorAll('.mode-btn[data-active="true"], .shunt-btn[data-active="true"], .lung-btn[data-active="true"], .scale-btn[data-active="true"], [data-case][data-active="true"], #btn-recr-yes[data-active="true"], #l2-healthy[data-active="true"], .l1-state[data-active="true"]').forEach(btn => {
      if (btn.closest('#vm-pers-panel, #vcs-modal-backdrop, #vcs-async-dock')) return;
      if (btn.classList.contains('lvl-tab') || btn.classList.contains('tab-btn') || btn.classList.contains('fs-btn') || btn.classList.contains('theme-btn')) return;
      baselineActiveBtns.push(btn);
    });
  }

  function performSimulatorReset(triggerBtn) {
    // 1) Reset Clinical Suite (asynchronies, IntelliSync+, O2 100%, ASV auto, OSCE case, holds)
    if (window.VMClinicalSuite && typeof window.VMClinicalSuite.resetClinical === 'function') {
      window.VMClinicalSuite.resetClinical();
    }
    // 2) Custom hook if provided by simulator
    if (typeof window.__VM_RESET_SIM === 'function') {
      window.__VM_RESET_SIM();
    } else {
      // 3) In-place restore of initial clinical mode/phenotype buttons (without changing user's current step/tab!)
      baselineActiveBtns.forEach(btn => {
        if (document.body.contains(btn) && btn.dataset.active !== 'true') {
          btn.click();
        }
      });
      // 4) In-place restore of all clinical sliders/inputs/selects
      baselineInputs.forEach(item => {
        if (!document.body.contains(item.el)) return;
        if (item.type === 'checkbox') {
          if (item.el.checked !== item.checked) {
            item.el.checked = item.checked;
            item.el.dispatchEvent(new Event('change', { bubbles: true }));
          }
        } else {
          item.el.value = item.val;
          item.el.dispatchEvent(new Event('input', { bubbles: true }));
          item.el.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
      // 5) Clear trend graphs if available
      const clearTrend = document.getElementById('btn-clear-trend');
      if (clearTrend) clearTrend.click();
    }
    // 6) Sync all custom Studio control widgets immediately
    try {
      widgets.forEach(w => { if (w && w.sync) w.sync(); });
    } catch (_) {}
    // 7) Brief crisp confirmation on the button (0 ms flash, 0 page reload!)
    const btn = triggerBtn || document.getElementById('vm-reset-btn');
    if (btn) {
      btn.innerHTML = '✓ Restablecido';
      clearTimeout(btn._rstTimer);
      btn._rstTimer = setTimeout(() => { btn.innerHTML = '↺ Restablecer'; }, 1250);
    }
  }

  function injectHeaderSwitchers() {
    if (document.getElementById('vm-pers-trigger')) return;
    setTimeout(captureVariableBaseline, 180);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'vm-pers-trigger';
    btn.className = 'vm-pers-btn';
    btn.setAttribute('aria-expanded', 'false');
    btn.title = 'Personalizar colores, tipografía, tamaño de letra y 10 estilos de controles';
    btn.innerHTML = '🎨 Personalizar ▾';

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.id = 'vm-reset-btn';
    resetBtn.className = 'vm-pers-btn vm-reset-btn';
    resetBtn.title = 'Restablecer todas las variables clínicas modificadas a sus valores iniciales (sin recargar)';
    resetBtn.innerHTML = '↺ Restablecer';
    resetBtn.addEventListener('click', () => performSimulatorReset(resetBtn));

    const btnTheme = document.getElementById('btn-theme');
    const topControls = document.querySelector('.top-controls, .hdr-actions, .bar-right, .monitor-controls, .monitor-actions');
    const header = document.querySelector('header');

    if (btnTheme) {
      btnTheme.insertAdjacentElement('beforebegin', resetBtn);
      btnTheme.insertAdjacentElement('beforebegin', btn);
      btnTheme.addEventListener('click', () => {
        setTimeout(() => {
          const nowNight = document.documentElement.classList.contains('light');
          setVisualStyle(nowNight ? 'warm_night' : (lastLightVisual || 'linen_jade'), true);
        }, 0);
      });
    } else if (topControls) {
      topControls.appendChild(resetBtn);
      topControls.appendChild(btn);
    } else if (header) {
      header.appendChild(resetBtn);
      header.appendChild(btn);
    } else {
      btn.style.cssText = 'position:fixed;bottom:14px;left:14px;z-index:9990;';
      resetBtn.style.cssText = 'position:fixed;bottom:14px;left:144px;z-index:9990;';
      document.body.appendChild(btn);
      document.body.appendChild(resetBtn);
    }

    buildPersonalizationPanel(btn);

    // Sync any native .theme-btn (e.g., APRV Beca / Atlas)
    document.querySelectorAll('.theme-btn').forEach(tb => {
      tb.addEventListener('click', () => {
        setTimeout(() => {
          const t = tb.dataset.theme;
          setVisualStyle(t === 'parchment' ? 'parchment_jade' : 'uci_grafito', true);
        }, 0);
      });
    });

    // Sync any native .fs-btn
    document.querySelectorAll('.fs-btn').forEach(fb => {
      fb.addEventListener('click', () => {
        if (VALID_FS.has(fb.dataset.fs)) {
          currentFs = fb.dataset.fs;
          document.documentElement.dataset.vmFs = currentFs;
          syncPanelActiveStates();
        }
      });
    });

    setVisualStyle(currentVisual, false);
    setFontPair(currentFont);
    setFontSize(currentFs);
  }

  function bindGlobalPopoverAutoHide() {
    document.addEventListener('pointerdown', e => {
      if (e.target.closest('input, button, select, .vm-ctrl-host, .knob-card, .quick-pill, .step-btn')) {
        dismissHoverPopovers();
      }
    }, true);
    document.addEventListener('input', dismissHoverPopovers, true);
  }

  function boot() {
    ensureGoogleFonts();
    bindGlobalPopoverAutoHide();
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
    setFontPair,
    setFontSize,
    styles: STYLE_LIST,
    fonts: FONT_LIST,
    list: CTRL_LIST,
    refresh: () => registries.forEach(updateWidget)
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
