/* ==========================================================================
   VENTILACION MECANICA LAB — TABLET PERFORMANCE & ERGONOMICS ENGINE v1.0
   Real hardware performance + touch/stylus usability across all 7 simulators:
   1) Caps Retina DPR at 2.0 (saves up to 55% GPU pixels on 3x tablets)
   2) Freezes requestAnimationFrame loops while tab is hidden (battery saver)
   3) Optional 30 fps Eco Mode for long teaching sessions on tablet battery
   4) Auto-resumes Web AudioContext on iPadOS/Safari return
   5) Retractable Clinical Bezel (▲ UCI) to keep waveforms 100% uncovered
   6) Touch-friendly [data-tip] popover (tap or ? mode, no mouse required)
   7) Unified font-size persistence + Lab VM switcher + 🎯 Modo Señalador
   ========================================================================== */
(function () {
  'use strict';
  if (window.__VMT_PERF_INIT__) return;
  window.__VMT_PERF_INIT__ = true;

  var STORAGE_ECO = 'vmt_eco_30fps';
  var STORAGE_BEZEL = 'vmt_bezel_open';
  var STORAGE_ZEN = 'vmt_zen_mode';
  var STORAGE_HIDDEN = 'vmt_hidden_zones_' + location.pathname;

  /* ------------------------------------------------------------------------
     1. GPU PERFORMANCE: Cap extreme 3x DPR to 2.0 on tablets/high-DPI screens
     ------------------------------------------------------------------------ */
  try {
    var nativeDPR = window.devicePixelRatio || 1;
    if (nativeDPR > 2) {
      Object.defineProperty(window, 'devicePixelRatio', {
        configurable: true,
        get: function () { return 2; }
      });
    }
  } catch (e) { /* safe fallback */ }

  /* ------------------------------------------------------------------------
     2. BATTERY SAVER: Pause rAF when tab/tablet is hidden + optional 30fps Eco
     ------------------------------------------------------------------------ */
  var nativeRAF = window.requestAnimationFrame.bind(window);
  var nativeCAF = window.cancelAnimationFrame.bind(window);
  var ecoMode = localStorage.getItem(STORAGE_ECO) === '1';
  var hiddenQueue = [];
  var fakeId = 900000;
  var pendingHandles = new Map();
  var lastTick = 0;

  function flushHiddenQueue() {
    if (document.hidden || !hiddenQueue.length) return;
    var items = hiddenQueue.splice(0, hiddenQueue.length);
    items.forEach(function (entry) {
      if (entry.canceled) return;
      nativeRAF(function (ts) {
        if (!entry.canceled) entry.cb(ts);
      });
    });
  }

  window.requestAnimationFrame = function (cb) {
    if (typeof cb !== 'function') return nativeRAF(cb);
    if (document.hidden) {
      var id = ++fakeId;
      var entry = { id: id, cb: cb, canceled: false };
      hiddenQueue.push(entry);
      pendingHandles.set(id, entry);
      return id;
    }
    if (!ecoMode) {
      return nativeRAF(cb);
    }
    // 30 fps Eco throttle (~33ms min cadence) cuts tablet GPU/CPU draw calls in half
    var ecoId = ++fakeId;
    var ecoEntry = { canceled: false, realId: 0 };
    pendingHandles.set(ecoId, ecoEntry);
    function step(ts) {
      if (ecoEntry.canceled) return;
      if (document.hidden) {
        hiddenQueue.push({ id: ecoId, cb: cb, canceled: false });
        return;
      }
      if (ts - lastTick < 31) {
        ecoEntry.realId = nativeRAF(step);
        return;
      }
      lastTick = ts;
      pendingHandles.delete(ecoId);
      cb(ts);
    }
    ecoEntry.realId = nativeRAF(step);
    return ecoId;
  };

  window.cancelAnimationFrame = function (id) {
    var entry = pendingHandles.get(id);
    if (entry) {
      entry.canceled = true;
      if (entry.realId) nativeCAF(entry.realId);
      pendingHandles.delete(id);
      return;
    }
    return nativeCAF(id);
  };

  /* ------------------------------------------------------------------------
     3. SAFARI/iPadOS AUDIO RESUME & VISIBILITY RECOVERY
     ------------------------------------------------------------------------ */
  var trackedAudioCtxs = [];
  try {
    var NativeAC = window.AudioContext || window.webkitAudioContext;
    if (NativeAC) {
      var WrappedAC = function () {
        var ctx = new NativeAC();
        trackedAudioCtxs.push(ctx);
        return ctx;
      };
      WrappedAC.prototype = NativeAC.prototype;
      if (window.AudioContext) window.AudioContext = WrappedAC;
      if (window.webkitAudioContext) window.webkitAudioContext = WrappedAC;
    }
  } catch (e) { /* safe fallback */ }

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) {
      flushHiddenQueue();
      trackedAudioCtxs.forEach(function (ctx) {
        if (ctx && ctx.state === 'suspended') {
          ctx.resume().catch(function () {});
        }
      });
    }
  });

  /* ------------------------------------------------------------------------
     4. DOM ENHANCEMENTS ON READY
     ------------------------------------------------------------------------ */
  function isTouchOrTablet() {
    return (
      window.innerWidth <= 1120 ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      navigator.maxTouchPoints > 0
    );
  }

  function initUI() {
    if (window.self !== window.top) return; // keep iframes untouched

    // A) Deduplicate PB-980 top -/+ buttons when Studio controls are mounted
    function checkDedupSteppers() {
      var hasStudio = !!document.querySelector('.vm-ctrl-wrap, .vm-fillbar, .vm-braun-wrap');
      if (hasStudio) {
        document.documentElement.classList.add('vmt-dedup-steppers');
      }
    }
    checkDedupSteppers();
    setTimeout(checkDedupSteppers, 350);
    setTimeout(checkDedupSteppers, 1000);

    // B) Sync font size across ALL simulators (fixes aprv-beca / aprv-monitor / aprv-anatomia)
    syncFontSize();

    // C) Setup retractable Clinical Bezel (#vcs-bezel) with safe-area & alarm indicator
    setupRetractableBezel();

    // D) Setup Touch-friendly [data-tip] support (so tablet finger taps show definitions)
    setupTouchTooltips();

    // E) Inject compact Lab VM & Tablet Performance menu + 🎯 Modo Señalador
    setupToolbarAndInspector();

    // F) Restore any hidden zones saved via Modo Señalador
    restoreHiddenZones();

    // G) Restore Zen mode if previously enabled
    if (localStorage.getItem(STORAGE_ZEN) === '1') {
      document.body.classList.add('vmt-zen-mode');
    }
  }

  /* --- Font-Size Sync --- */
  function syncFontSize() {
    var saved = localStorage.getItem('vm_font_size');
    var btns = Array.from(document.querySelectorAll('button')).filter(function (b) {
      var t = (b.textContent || '').trim();
      return t === 'A' || t === 'A+' || t === 'A++';
    });
    if (!btns.length) return;
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var t = (b.textContent || '').trim();
        var key = t === 'A++' ? 'xl' : (t === 'A+' ? 'lg' : 'sm');
        try { localStorage.setItem('vm_font_size', key); } catch (e) {}
      });
    });
    if (saved && (saved === 'lg' || saved === 'xl')) {
      var targetLabel = saved === 'xl' ? 'A++' : 'A+';
      var match = btns.find(function (b) { return (b.textContent || '').trim() === targetLabel; });
      if (match && !match.classList.contains('active') && !match.getAttribute('aria-pressed')) {
        // Only auto-apply on pages that did not already restore it natively
        if (location.pathname.indexOf('aprv-beca') !== -1 ||
            location.pathname.indexOf('aprv-monitor') !== -1 ||
            location.pathname.indexOf('aprv-anatomia') !== -1) {
          setTimeout(function () { match.click(); }, 180);
        }
      }
    }
  }

  /* --- Retractable Clinical Bezel --- */
  function setupRetractableBezel() {
    function mountBezelToggle() {
      var bezel = document.getElementById('vcs-bezel');
      if (!bezel || document.getElementById('vmt-bezel-fab')) return;

      var fab = document.createElement('button');
      fab.id = 'vmt-bezel-fab';
      fab.type = 'button';
      fab.setAttribute('aria-label', 'Mostrar u ocultar barra clínica UCI');
      document.body.appendChild(fab);

      // Default on tablet (<= 1120px): collapsed so curves are 100% uncovered!
      var stored = localStorage.getItem(STORAGE_BEZEL);
      var isOpen = stored !== null ? stored === '1' : window.innerWidth > 1120;

      function updateBezelUI() {
        var alarmBadge = document.querySelector('#vcs-btn-alarms .vcs-badge');
        var alarmCount = alarmBadge ? parseInt(alarmBadge.textContent || '0', 10) || 0 : 0;
        var hasAlarm = alarmCount > 0;
        fab.classList.toggle('vmt-has-alarm', hasAlarm && !isOpen);

        bezel.classList.toggle('vmt-bezel-hidden', !isOpen);
        document.body.classList.toggle('vmt-bezel-collapsed', !isOpen);

        if (isOpen) {
          fab.innerHTML = '<span class="vmt-fab-dot"></span><span>▼ Ocultar UCI</span>';
          fab.style.bottom = 'calc(54px + var(--vmt-safe-b))';
        } else {
          fab.innerHTML =
            '<span class="vmt-fab-dot"></span><span>▲ UCI' +
            (hasAlarm ? ' · 🚨 ' + alarmCount : '') +
            '</span>';
          fab.style.bottom = 'calc(10px + var(--vmt-safe-b))';
        }
      }

      fab.addEventListener('click', function () {
        isOpen = !isOpen;
        try { localStorage.setItem(STORAGE_BEZEL, isOpen ? '1' : '0'); } catch (e) {}
        updateBezelUI();
      });

      // Observe alarm badge updates so FAB reflects live alarm state even when collapsed
      var alarmBtn = document.getElementById('vcs-btn-alarms');
      if (alarmBtn && window.MutationObserver) {
        new MutationObserver(updateBezelUI).observe(alarmBtn, {
          childList: true,
          subtree: true,
          attributes: true,
          characterData: true
        });
      }
      updateBezelUI();
    }

    mountBezelToggle();
    setTimeout(mountBezelToggle, 400);
    setTimeout(mountBezelToggle, 1200);
  }

  /* --- Touch-Friendly Tooltips ([data-tip]) --- */
  function setupTouchTooltips() {
    var card = document.createElement('div');
    card.id = 'vmt-touch-tip';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-live', 'polite');
    card.innerHTML =
      '<div class="vmt-tt-head">' +
        '<span class="vmt-tt-title" id="vmt-tt-title"></span>' +
        '<button type="button" class="vmt-tt-close" id="vmt-tt-close" aria-label="Cerrar">✕</button>' +
      '</div>' +
      '<div class="vmt-tt-body" id="vmt-tt-body"></div>';
    document.body.appendChild(card);

    var titleEl = card.querySelector('#vmt-tt-title');
    var bodyEl = card.querySelector('#vmt-tt-body');
    var closeBtn = card.querySelector('#vmt-tt-close');

    function closeTip() {
      card.classList.remove('open');
    }
    closeBtn.addEventListener('click', closeTip);

    function extractTipContent(el) {
      // 1) Try triggering mouseover briefly to read the simulator's own rich popover content
      var nativePop =
        document.getElementById('hover-popover') ||
        document.getElementById('tip-pop') ||
        document.getElementById('tooltip') ||
        document.querySelector('[role="tooltip"]');

      try {
        el.dispatchEvent(new MouseEvent('mouseover', { bubbles: true, cancelable: true }));
        el.dispatchEvent(new MouseEvent('mouseenter', { bubbles: false, cancelable: true }));
      } catch (e) {}

      if (nativePop) {
        var txt = (nativePop.innerText || nativePop.textContent || '').trim();
        if (txt.length > 6) {
          var lines = txt.split('\n').filter(Boolean);
          var head = lines[0] || el.getAttribute('data-tip') || 'Concepto clínico';
          var rest = lines.slice(1).join(' · ') || txt;
          // Hide native mouse popover so we show clean touch card without duplicates
          try {
            el.dispatchEvent(new MouseEvent('mouseout', { bubbles: true, cancelable: true }));
          } catch (e) {}
          return { title: head, body: rest };
        }
      }

      // 2) Fallback: data-tip text or title attribute
      var raw = el.getAttribute('data-tip') || el.getAttribute('title') || '';
      var label = (el.textContent || '').trim().slice(0, 48) || raw;
      return { title: label, body: raw };
    }

    function openTouchTipFor(el) {
      var info = extractTipContent(el);
      if (!info || !info.body) return;
      titleEl.textContent = info.title;
      bodyEl.textContent = info.body;
      card.classList.add('open');
    }

    // Intercept taps on [data-tip] ONLY when Touch Help (?) mode is explicitly active!
    // Never pop up unsolicited tooltips when tapping sliders, -/+ buttons, or cards in normal use.
    document.addEventListener('click', function (ev) {
      if (document.body.classList.contains('vmt-inspect-mode')) return;
      if (card.contains(ev.target)) return;

      var helpActive = document.body.classList.contains('vmt-help-mode');
      if (!helpActive) {
        if (card.classList.contains('open')) closeTip();
        return;
      }

      // Allow toggling ? button itself or toolbar buttons without intercepting
      if (ev.target.closest && ev.target.closest('#vmt-toolbar, #vmt-menu-pop, #vmt-bezel-fab')) return;

      var tipEl = ev.target.closest && ev.target.closest('[data-tip]');
      if (!tipEl) {
        if (card.classList.contains('open')) closeTip();
        return;
      }

      ev.preventDefault();
      ev.stopPropagation();
      openTouchTipFor(tipEl);
    }, true);
  }

  /* --- Lab VM Switcher + Eco 30fps + Touch Help + 🎯 Modo Señalador --- */
  function setupToolbarAndInspector() {
    var relRoot = location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '');
    var isSubdir = /\/(pb980|aprv|aprv-beca|aprv-basico|aprv-monitor|aprv-anatomia|libro|estilo|tipografia)$/.test(relRoot);
    var prefix = isSubdir ? '../' : './';

    var sims = [
      { id: 'pb980', name: '1 · PB-980 / Hamilton Beca', sub: 'Pulmón vivo + Modelo Rodrigo', href: prefix + 'pb980/' },
      { id: 'aprv-beca', name: '2 · APRV Beca (Cabina)', sub: 'Regla 16 s + Sano vs Enfermo', href: prefix + 'aprv-beca/' },
      { id: 'aprv-basico', name: '3 · APRV Paso a Paso', sub: 'Guía visual desde la fisiología', href: prefix + 'aprv-basico/' },
      { id: 'aprv-monitor', name: '4 · Monitor APRV RC', sub: 'Osciloscopio puro 16 s', href: prefix + 'aprv-monitor/' },
      { id: 'aprv', name: '5 · APRV / TCAV Avanzado', sub: '75% PEFR + Mecánica completa', href: prefix + 'aprv/' },
      { id: 'aprv-anatomia', name: '6 · Atlas Anatómico APRV', sub: 'TOT → Tráquea → Capilar', href: prefix + 'aprv-anatomia/' },
      { id: 'root', name: '7 · Simulador VM 7 Ecosistemas', sub: 'Laboratorio completo multi-modo', href: prefix },
      { id: 'libro', name: '📖 Libro Maestro (Edición 2.0)', sub: 'Manual técnico + código íntegro', href: prefix + 'libro/' }
    ];

    var toolbar = document.createElement('div');
    toolbar.id = 'vmt-toolbar';
    toolbar.innerHTML =
      '<button type="button" class="vmt-pill-btn" id="vmt-btn-menu" title="Optimización tablet y simuladores">⚡ Tablet ▾</button>' +
      '<button type="button" class="vmt-pill-btn" id="vmt-btn-help" title="Toca cualquier sigla para ver su definición">?</button>';

    // Try mounting cleanly inside the existing top bar if space permits; otherwise unobtrusive floating corner
    var targetBar =
      document.querySelector('header .controls, header .header-right, header .hdr-actions, .topbar-actions') ||
      document.querySelector('header');
    if (targetBar && window.innerWidth >= 900) {
      targetBar.appendChild(toolbar);
    } else {
      toolbar.classList.add('vmt-toolbar-float');
      document.body.appendChild(toolbar);
    }

    var pop = document.createElement('div');
    pop.id = 'vmt-menu-pop';
    document.body.appendChild(pop);

    var btnMenu = toolbar.querySelector('#vmt-btn-menu');
    var btnHelp = toolbar.querySelector('#vmt-btn-help');

    btnHelp.addEventListener('click', function () {
      var active = document.body.classList.toggle('vmt-help-mode');
      btnHelp.setAttribute('data-active', active ? 'true' : 'false');
    });

    function renderMenu() {
      var zenOn = document.body.classList.contains('vmt-zen-mode');
      var inspOn = document.body.classList.contains('vmt-inspect-mode');
      var hiddenCount = getHiddenList().length;

      var html = '';
      html += '<div class="vmt-sec-title">Rendimiento y Ergonomía Tablet</div>';

      html +=
        '<div class="vmt-toggle-row" data-act="eco">' +
          '<div><b>🔋 Modo Eco 30 fps (Batería)</b><small>Reduce carga GPU/calor manteniendo fluidez</small></div>' +
          '<span class="vmt-state-tag ' + (ecoMode ? 'on' : '') + '">' + (ecoMode ? 'ON' : 'OFF') + '</span>' +
        '</div>';

      html +=
        '<div class="vmt-toggle-row" data-act="zen">' +
          '<div><b>🧘 Vista Zen (Minimalista)</b><small>Oculta barras de texto y libera altura</small></div>' +
          '<span class="vmt-state-tag ' + (zenOn ? 'on' : '') + '">' + (zenOn ? 'ON' : 'OFF') + '</span>' +
        '</div>';

      html +=
        '<div class="vmt-toggle-row" data-act="inspect">' +
          '<div><b>🎯 Modo Señalador en Vivo</b><small>Toca cualquier recuadro para ocultarlo o copiar su nombre</small></div>' +
          '<span class="vmt-state-tag ' + (inspOn ? 'on' : '') + '">' + (inspOn ? 'ON' : 'OFF') + '</span>' +
        '</div>';

      if (hiddenCount > 0) {
        html +=
          '<div class="vmt-toggle-row" data-act="restore">' +
            '<div><b>👁️ Restaurar zonas ocultas (' + hiddenCount + ')</b><small>Vuelve a mostrar todos los paneles</small></div>' +
            '<span class="vmt-state-tag">↺</span>' +
          '</div>';
      }

      html += '<div class="vmt-sec-title" style="margin-top:10px;">Ir a otro simulador</div>';
      html += '<div class="vmt-nav-list">';
      sims.forEach(function (s) {
        var isCur = (s.id === 'root' && !isSubdir) || (s.id !== 'root' && relRoot.endsWith('/' + s.id));
        html +=
          '<a class="vmt-nav-link ' + (isCur ? 'current' : '') + '" href="' + s.href + '">' +
            '<div>' + s.name + '<br><span>' + s.sub + '</span></div>' +
            (isCur ? '<span>●</span>' : '<span>→</span>') +
          '</a>';
      });
      html += '</div>';

      pop.innerHTML = html;
    }

    function positionPop() {
      var rect = btnMenu.getBoundingClientRect();
      var pw = Math.min(310, window.innerWidth - 20);
      var left = Math.min(window.innerWidth - pw - 10, Math.max(10, rect.right - pw));
      var top = Math.min(window.innerHeight - 120, rect.bottom + 6);
      pop.style.left = left + 'px';
      pop.style.top = top + 'px';
    }

    btnMenu.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var open = !pop.classList.contains('open');
      if (open) {
        renderMenu();
        positionPop();
        pop.classList.add('open');
        btnMenu.setAttribute('data-active', 'true');
      } else {
        pop.classList.remove('open');
        btnMenu.setAttribute('data-active', 'false');
      }
    });

    document.addEventListener('click', function (ev) {
      if (pop.classList.contains('open') && !pop.contains(ev.target) && ev.target !== btnMenu) {
        pop.classList.remove('open');
        btnMenu.setAttribute('data-active', 'false');
      }
    });

    pop.addEventListener('click', function (ev) {
      var row = ev.target.closest('.vmt-toggle-row');
      if (!row) return;
      var act = row.getAttribute('data-act');
      if (act === 'eco') {
        ecoMode = !ecoMode;
        try { localStorage.setItem(STORAGE_ECO, ecoMode ? '1' : '0'); } catch (e) {}
        renderMenu();
      } else if (act === 'zen') {
        var on = document.body.classList.toggle('vmt-zen-mode');
        try { localStorage.setItem(STORAGE_ZEN, on ? '1' : '0'); } catch (e) {}
        renderMenu();
      } else if (act === 'inspect') {
        pop.classList.remove('open');
        btnMenu.setAttribute('data-active', 'false');
        toggleInspector();
      } else if (act === 'restore') {
        restoreAllHiddenZones();
        renderMenu();
      }
    });

    /* --- 🎯 Modo Señalador (Live UI Picker) --- */
    var bar = document.createElement('div');
    bar.id = 'vmt-inspect-bar';
    bar.innerHTML =
      '<span id="vmt-insp-label">🎯 Toca cualquier panel o tarjeta para señalarlo</span>' +
      '<button type="button" id="vmt-insp-hide" style="display:none;">🙈 Ocultar zona</button>' +
      '<button type="button" class="primary" id="vmt-insp-copy" style="display:none;">📋 Copiar referencia</button>' +
      '<button type="button" id="vmt-insp-exit">✕ Salir</button>';
    document.body.appendChild(bar);

    var selectedEl = null;
    var inspLabel = bar.querySelector('#vmt-insp-label');
    var inspHide = bar.querySelector('#vmt-insp-hide');
    var inspCopy = bar.querySelector('#vmt-insp-copy');
    var inspExit = bar.querySelector('#vmt-insp-exit');

    function describeEl(el) {
      var tag = el.tagName.toLowerCase();
      var id = el.id ? '#' + el.id : '';
      var h = el.querySelector('h1,h2,h3,h4,.panel-title,.card-title,.sec-head');
      var heading = h ? (h.textContent || '').trim().slice(0, 36) : '';
      var rect = el.getBoundingClientRect();
      return {
        selector: id || (tag + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '')),
        name: heading || id || tag,
        dims: Math.round(rect.width) + '×' + Math.round(rect.height) + 'px'
      };
    }

    function clearSelection() {
      if (selectedEl) selectedEl.classList.remove('vmt-inspect-outline');
      selectedEl = null;
      inspHide.style.display = 'none';
      inspCopy.style.display = 'none';
      inspLabel.textContent = '🎯 Toca cualquier panel o tarjeta para señalarlo';
    }

    function toggleInspector(forceOff) {
      var on = forceOff ? false : !document.body.classList.contains('vmt-inspect-mode');
      document.body.classList.toggle('vmt-inspect-mode', on);
      bar.classList.toggle('open', on);
      if (!on) clearSelection();
    }

    inspExit.addEventListener('click', function () { toggleInspector(true); });

    inspHide.addEventListener('click', function () {
      if (!selectedEl) return;
      var info = describeEl(selectedEl);
      selectedEl.classList.remove('vmt-inspect-outline');
      selectedEl.classList.add('vmt-user-hidden');
      if (info.selector) {
        var list = getHiddenList();
        if (list.indexOf(info.selector) === -1) {
          list.push(info.selector);
          try { localStorage.setItem(STORAGE_HIDDEN, JSON.stringify(list)); } catch (e) {}
        }
      }
      clearSelection();
      inspLabel.textContent = '✅ Zona oculta (restaurala en ⚡ Tablet ▾)';
    });

    inspCopy.addEventListener('click', function () {
      if (!selectedEl) return;
      var info = describeEl(selectedEl);
      var page = (document.title || location.pathname).split('—')[0].trim();
      var snippet = '[' + page + ' · ' + info.name + ' (' + info.selector + ' · ' + info.dims + ' en ' + window.innerWidth + '×' + window.innerHeight + ')]: ';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(snippet).catch(function () {});
      }
      inspLabel.textContent = '📋 Copiado: ' + snippet;
    });

    document.addEventListener('click', function (ev) {
      if (!document.body.classList.contains('vmt-inspect-mode')) return;
      if (bar.contains(ev.target) || pop.contains(ev.target) || toolbar.contains(ev.target)) return;
      ev.preventDefault();
      ev.stopPropagation();

      // Snap to nearest meaningful card/panel/section container
      var target = ev.target.closest('section, aside, header, .card, .panel, .ctrl-card, [id^="panel-"], [id^="tile-"], #vcs-bezel, #vcs-alarm-banner, .live-change-bar') || ev.target;
      if (selectedEl) selectedEl.classList.remove('vmt-inspect-outline');
      selectedEl = target;
      selectedEl.classList.add('vmt-inspect-outline');
      var info = describeEl(selectedEl);
      inspLabel.textContent = '🎯 ' + info.name + ' (' + info.dims + ')';
      inspHide.style.display = 'inline-block';
      inspCopy.style.display = 'inline-block';
    }, true);
  }

  function getHiddenList() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_HIDDEN) || '[]') || [];
    } catch (e) {
      return [];
    }
  }

  function restoreHiddenZones() {
    getHiddenList().forEach(function (sel) {
      try {
        var el = document.querySelector(sel);
        if (el) el.classList.add('vmt-user-hidden');
      } catch (e) {}
    });
  }

  function restoreAllHiddenZones() {
    document.querySelectorAll('.vmt-user-hidden').forEach(function (el) {
      el.classList.remove('vmt-user-hidden');
    });
    try { localStorage.removeItem(STORAGE_HIDDEN); } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI);
  } else {
    initUI();
  }
})();
