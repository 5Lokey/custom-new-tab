(() => {
  const STORE_KEY = "cnt_theme_plus_v1";

  const EXTRA_ACCENTS = [
    { id: "teal", label: "Бирюзовый", color: "#5eead4", soft: "rgba(94, 234, 212, 0.16)" },
    { id: "indigo", label: "Индиго", color: "#818cf8", soft: "rgba(129, 140, 248, 0.18)" },
    { id: "rose", label: "Розовый", color: "#f472b6", soft: "rgba(244, 114, 182, 0.16)" },
    { id: "silver", label: "Серебро", color: "#cbd5e1", soft: "rgba(203, 213, 225, 0.16)" }
  ];

  const EXTRA_BACKDROPS = [
    { id: "grid", label: "Сетка" },
    { id: "aurora", label: "Сияние" },
    { id: "grain", label: "Шум" }
  ];

  const TONES = [
    { id: "graphite", label: "Графит", darkBg: "", lightBg: "" },
    { id: "oled", label: "OLED", darkBg: "#090a0c", lightBg: "#f8fafc" },
    { id: "midnight", label: "Полночь", darkBg: "#0e131d", lightBg: "#eef3fa" },
    { id: "warm", label: "Тёплая", darkBg: "#171513", lightBg: "#f5f2ec" },
    { id: "forest", label: "Лес", darkBg: "#101614", lightBg: "#eef4f1" },
    { id: "plum", label: "Слива", darkBg: "#171219", lightBg: "#f5eff7" }
  ];

  const GRAIN_SVG =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://w3.org' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.14'/%3E%3C/svg%3E\")";

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveState(next) {
    localStorage.setItem(STORE_KEY, JSON.stringify(next));
  }

  function isLightTheme() {
    const html = document.documentElement;
    const body = document.body;
    const marker = [
      html.dataset.theme,
      body?.dataset?.theme,
      html.className,
      body?.className
    ].join(" ").toLowerCase();
    return marker.includes("light");
  }

  function injectStyles() {
    document.getElementById("cnt-theme-plus-style")?.remove();
    const style = document.createElement("style");
    style.id = "cnt-theme-plus-style";
    style.textContent = `
      :root {
        --cnt-plus-accent: #8ab4f8;
        --cnt-plus-accent-soft: rgba(138, 180, 248, 0.16);
      }

      body .logo,
      body #grid {
        opacity: 1;
        transform: translateY(0) scale(1);
        filter: blur(0px);
        transition:
          opacity 0.22s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
          filter 0.22s cubic-bezier(0.22, 1, 0.36, 1) !important;
        will-change: opacity, transform, filter;
      }

      body.nt-logo-hidden .logo {
        display: block !important;
        opacity: 0 !important;
        transform: translateY(-10px) scale(0.94) !important;
        filter: blur(4px) !important;
        pointer-events: none !important;
      }
      
      body.nt-hide-grid #grid {
        display: flex !important;
        opacity: 0 !important;
        transform: translateY(-10px) scale(0.95) !important;
        filter: blur(4px) !important;
        pointer-events: none !important;
      }

      html[data-cnt-tone="oled"],
      html[data-cnt-tone="midnight"],
      html[data-cnt-tone="warm"],
      html[data-cnt-tone="forest"],
      html[data-cnt-tone="plum"],
      html[data-cnt-tone="oled"] body,
      html[data-cnt-tone="midnight"] body,
      html[data-cnt-tone="warm"] body,
      html[data-cnt-tone="forest"] body,
      html[data-cnt-tone="plum"] body {
        background-color: var(--cnt-plus-bg) !important;
        transition: background-color 0.2s ease;
      }

      #cnt-plus-backdrop-layer {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100vh;
        border-radius: 0;
        pointer-events: none;
        z-index: 0;
        opacity: 0;
        transition: opacity 0.22s ease;
      }

      #cnt-plus-backdrop-layer.is-visible {
        opacity: 1;
      }

      #cnt-plus-backdrop-layer[data-mode="grid"] {
        background-image:
          linear-gradient(to right, rgba(148, 163, 184, 0.075) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(148, 163, 184, 0.075) 1px, transparent 1px);
        background-size: 32px 32px;
        mask-image: radial-gradient(ellipse 75% 70% at 50% 42%, #000 35%, transparent 100%);
        -webkit-mask-image: radial-gradient(ellipse 75% 70% at 50% 42%, #000 35%, transparent 100%);
      }

      #cnt-plus-backdrop-layer[data-mode="aurora"] {
        background:
          radial-gradient(ellipse 58% 52% at 22% 18%, var(--cnt-plus-accent-soft), transparent 72%),
          radial-gradient(ellipse 52% 48% at 82% 80%, rgba(148, 163, 184, 0.11), transparent 74%);
      }

      #cnt-plus-backdrop-layer[data-mode="grain"] {
        background-image: ${GRAIN_SVG};
        background-repeat: repeat;
        background-size: 140px 140px;
      }

      .cnt-plus-dot {
        width: 18px;
        height: 18px;
        border-radius: 999px;
        border: 2px solid transparent;
        padding: 0;
        cursor: pointer;
        flex: 0 0 auto;
        transition: transform 0.14s ease, border-color 0.14s ease;
      }

      .cnt-plus-dot:hover {
        transform: scale(1.1);
      }

      .cnt-plus-dot.is-active {
        border-color: #ffffff;
        box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45);
      }

      .cnt-plus-grid-capsule {
        display: grid !important;
        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
        gap: 4px !important;
        width: 100% !important;
        border-radius: 14px !important;
        padding: 4px !important;
        box-sizing: border-box !important;
      }

      .cnt-plus-grid-capsule > button,
      .cnt-plus-grid-capsule > [role="button"] {
        width: 100% !important;
        min-width: 0 !important;
        justify-content: center !important;
        text-align: center !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        padding: 6px 4px !important;
        margin: 0 !important;
        border-radius: 10px !important;
        font-size: 12px !important;
        line-height: 1.15 !important;
        box-sizing: border-box !important;
      }

      .cnt-plus-pill {
        appearance: none;
        border: 1px solid transparent;
        background: transparent;
        color: inherit;
        font: inherit;
        cursor: pointer;
        transition: background-color 0.14s ease, border-color 0.14s ease;
      }

      .cnt-plus-pill:hover {
        border-color: rgba(148, 163, 184, 0.35);
      }

      .cnt-plus-pill.is-active {
        background: var(--cnt-plus-accent-soft);
        border-color: var(--cnt-plus-accent);
      }

      .cnt-plus-tone-row {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        gap: 10px;
        margin-top: 8px;
        font-size: 12px;
      }

      .cnt-plus-tone-pills {
        border: 1px solid rgba(148, 163, 184, 0.22);
      }
    `;
    document.head.appendChild(style);
  }

  function ensureBackdropLayer() {
    let layer = document.getElementById("cnt-plus-backdrop-layer");
    if (!layer && document.body) {
      layer = document.createElement("div");
      layer.id = "cnt-plus-backdrop-layer";
      layer.setAttribute("aria-hidden", "true");
      document.body.prepend(layer);
    }
    return layer;
  }

  function applyState(state) {
    const html = document.documentElement;
    const accentObj = EXTRA_ACCENTS.find((a) => a.id === state.accent);
    if (accentObj) {
      html.style.setProperty("--cnt-plus-accent", accentObj.color);
      html.style.setProperty("--cnt-plus-accent-soft", accentObj.soft);
      html.style.setProperty("--accent", accentObj.color);
      html.style.setProperty("--accent-color", accentObj.color); html.style.setProperty("--nt-accent", accentObj.color, "important");
      html.dataset.cntAccent = accentObj.id;
    } else {
      delete html.dataset.cntAccent; setTimeout(() => { const act = document.querySelector(".nt-swatch.active"); const c = (act && (act.dataset.color || getComputedStyle(act).backgroundColor)) || getComputedStyle(html).getPropertyValue("--nt-accent").trim(); if (c) { html.style.setProperty("--nt-accent", c, "important"); html.style.setProperty("--cnt-plus-accent", c); html.style.setProperty("--cnt-plus-accent-soft", "color-mix(in srgb, " + c + " 18%, transparent)"); html.style.setProperty("--accent", c); html.style.setProperty("--accent-color", c); } }, 0);
    }

    const layer = ensureBackdropLayer();
    if (layer) {
      if (state.backdrop === "grid" || state.backdrop === "aurora" || state.backdrop === "grain") {
        layer.dataset.mode = state.backdrop;
        layer.classList.add("is-visible");
        html.dataset.cntBackdrop = state.backdrop;
      } else {
        layer.classList.remove("is-visible");
        delete layer.dataset.mode;
        delete html.dataset.cntBackdrop;
      }
    }

    const toneObj = TONES.find((t) => t.id === state.tone) || TONES[0];
    if (toneObj.id === "graphite") {
      delete html.dataset.cntTone;
      html.style.removeProperty("--cnt-plus-bg");
    } else {
      const light = isLightTheme();
      html.dataset.cntTone = toneObj.id;
      html.style.setProperty("--cnt-plus-bg", light ? toneObj.lightBg : toneObj.darkBg);
    }

    document.querySelectorAll(".cnt-plus-dot").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.id === state.accent);
    });
    document.querySelectorAll(".cnt-plus-pill[data-kind='backdrop']").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.id === state.backdrop);
    });
    document.querySelectorAll(".cnt-plus-pill[data-kind='tone']").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.id === (state.tone || "graphite"));
    });
  }

  function findRowByLabel(labels) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const text = node.textContent.trim();
      if (labels.includes(text) && node.parentElement?.parentElement) {
        return node.parentElement.parentElement;
      }
    }
    return null;
  }

  function mountControls() {
    const state = loadState();
    ensureBackdropLayer();

    const accentRow = findRowByLabel(["Акцент", "Accent"]);
    if (accentRow && !accentRow.querySelector(".cnt-plus-dot")) {
      const host = accentRow.lastElementChild || accentRow;
      host.style.flexWrap = "wrap";
      host.style.gap = host.style.gap || "6px";

      host.querySelectorAll("button, [role='button']").forEach((btn) => {
        btn.addEventListener("click", () => {
          const next = { ...loadState(), accent: "" };
          saveState(next);
          applyState(next);
        });
      });

      EXTRA_ACCENTS.forEach((item) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "cnt-plus-dot";
        dot.dataset.id = item.id;
        dot.title = item.label;
        dot.setAttribute("aria-label", item.label);
        dot.style.backgroundColor = item.color;
        dot.addEventListener("click", () => {
          const next = { ...loadState(), accent: item.id };
          saveState(next);
          applyState(next);
        });
        host.appendChild(dot);
      });
    }

    const backdropRow = findRowByLabel(["Фон", "Backdrop", "Background"]);
    if (backdropRow && !backdropRow.querySelector(".cnt-plus-pill[data-kind='backdrop']")) {
      const host = backdropRow.lastElementChild || backdropRow;
      host.classList.add("cnt-plus-grid-capsule");

      host.querySelectorAll("button, [role='button']").forEach((btn) => {
        btn.addEventListener("click", () => {
          const next = { ...loadState(), backdrop: "" };
          saveState(next);
          applyState(next);
        });
      });

      EXTRA_BACKDROPS.forEach((item) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "cnt-plus-pill";
        pill.dataset.kind = "backdrop";
        pill.dataset.id = item.id;
        pill.textContent = item.label;
        pill.addEventListener("click", () => {
          const next = { ...loadState(), backdrop: item.id };
          saveState(next);
          applyState(next);
        });
        host.appendChild(pill);
      });

      if (!document.querySelector(".cnt-plus-tone-row")) {
        const toneRow = document.createElement("div");
        toneRow.className = "cnt-plus-tone-row";
        const label = document.createElement("span");
        label.textContent = "Палитра";
        const pills = document.createElement("div");
        pills.className = "cnt-plus-tone-pills cnt-plus-grid-capsule";

        TONES.forEach((tone) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "cnt-plus-pill";
          btn.dataset.kind = "tone";
          btn.dataset.id = tone.id;
          btn.textContent = tone.label;
          btn.addEventListener("click", () => {
            const next = { ...loadState(), tone: tone.id };
            saveState(next);
            applyState(next);
          });
          pills.appendChild(btn);
        });

        toneRow.append(label, pills);
        backdropRow.after(toneRow);
      }
    }

    const resetBtn = Array.from(document.querySelectorAll("button")).find((b) =>
      ["Сбросить вид", "Reset view"].includes(b.textContent.trim())
    );
    if (resetBtn && !resetBtn.dataset.cntPlusBound) {
      resetBtn.dataset.cntPlusBound = "1";
      resetBtn.addEventListener("click", () => {
        const cleared = {};
        saveState(cleared);
        applyState(cleared);
      });
    }

    applyState(state);
  }

  injectStyles();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountControls, { once: true });
  } else {
    mountControls();
  }

  const themeObserver = new MutationObserver(() => applyState(loadState()));
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
})();
/*LOGO_FADE*/(()=>{const e=document.createElement("style");e.textContent="body .logo{animation:none!important;opacity:1;transform:translateY(0) scale(1);filter:blur(0px);transition:opacity .22s cubic-bezier(.22,1,.36,1),transform .22s cubic-bezier(.22,1,.36,1),filter .22s cubic-bezier(.22,1,.36,1)!important}body.nt-logo-hidden .logo{animation:none!important;opacity:0!important;transform:translateY(-10px) scale(.94)!important;filter:blur(4px)!important;pointer-events:none!important;transition:opacity .22s cubic-bezier(.22,1,.36,1),transform .22s cubic-bezier(.22,1,.36,1),filter .22s cubic-bezier(.22,1,.36,1)!important}";document.head.appendChild(e)})();/*END_LOGO_FADE*/
/*ACCENT_MORE*/(()=>{const e=document.createElement("style");e.id="tp-accent-more";e.textContent=":root{--tp-acc:var(--cnt-plus-accent,var(--nt-accent,#8ab4f8))}.search-box{transition:border-color .18s ease,box-shadow .18s ease!important}.search-box:hover,.search-box:has(input:focus-visible){border-color:var(--tp-acc)!important;box-shadow:0 0 0 1px color-mix(in srgb,var(--tp-acc) 45%,transparent),0 8px 26px color-mix(in srgb,var(--tp-acc) 16%,transparent)!important}.search-box input{caret-color:var(--tp-acc)!important}.search-box button:hover,.ai-btn:hover,[class*=\"ai-mode\"]:hover{border-color:var(--tp-acc)!important;background:color-mix(in srgb,var(--tp-acc) 14%,transparent)!important}#grid .tile:hover .icon{border-color:var(--tp-acc)!important;box-shadow:0 0 0 1px color-mix(in srgb,var(--tp-acc) 45%,transparent),0 6px 18px color-mix(in srgb,var(--tp-acc) 22%,transparent)!important}#grid .tile:hover .label{color:color-mix(in srgb,var(--tp-acc) 42%,#ffffff)!important}.suggestions li:hover{background:color-mix(in srgb,var(--tp-acc) 14%,transparent)!important}.rail-btn:hover,.apps-btn:hover,.drawer-action:hover{color:var(--tp-acc)!important;background:color-mix(in srgb,var(--tp-acc) 12%,transparent)!important}.drawer-io-row button:hover,.ai-drawer button:hover{border-color:var(--tp-acc)!important;color:var(--tp-acc)!important;background:color-mix(in srgb,var(--tp-acc) 14%,transparent)!important}.topbar a:hover,.topbar button:hover,#topMail:hover{color:var(--tp-acc)!important;background:color-mix(in srgb,var(--tp-acc) 14%,transparent)!important}.modal input:focus{border-color:var(--tp-acc)!important;outline:none!important}input[type=\"range\"]{accent-color:var(--tp-acc)!important}";document.head.appendChild(e);addEventListener("load",()=>setTimeout(()=>{const a=document.activeElement;if(a&&a.tagName==="INPUT"&&!a.value&&a.closest(".search-box"))a.blur()},0),{once:true})})();/*END_ACCENT_MORE*/
/*CAPSULE_SYNC*/(()=>{const st=document.createElement("style");st.textContent=".cnt-plus-grid-capsule > button, .cnt-plus-grid-capsule > [role=\"button\"]{border:1px solid transparent!important;transition:background .16s ease,border-color .16s ease,color .16s ease!important}.cnt-plus-grid-capsule > .active, .cnt-plus-grid-capsule > .is-active{background:var(--cnt-plus-accent-soft,rgba(138,180,248,.16))!important;border-color:var(--cnt-plus-accent,var(--nt-accent,#8ab4f8))!important;color:#fff!important}";document.head.appendChild(st);document.addEventListener("click",e=>{const b=e.target.closest(".cnt-plus-grid-capsule button, .cnt-plus-grid-capsule [role=\"button\"]");if(!b)return;const cap=b.closest(".cnt-plus-grid-capsule");setTimeout(()=>{cap.querySelectorAll("button, [role=\"button\"]").forEach(x=>{const on=x===b;x.classList.toggle("active",on);x.classList.toggle("is-active",on)})},0)},false)})();/*END_CAPSULE_SYNC*/
/*LOGO_COLOR_FADE*/(()=>{const st=document.createElement("style");st.textContent="body .logo.tp-logo-swap{opacity:.12!important;transform:translateY(-3px) scale(.985)!important;filter:blur(2.5px)!important}body .logo .nt-logo-ch{transition:color .24s ease!important}";document.head.appendChild(st);let tm;document.addEventListener("click",e=>{const b=e.target.closest("[data-logo]");if(!b)return;const mode=b.dataset.logo;if(mode==="hidden")return;const logo=document.querySelector(".logo");if(!logo||b.classList.contains("active"))return;clearTimeout(tm);logo.classList.add("tp-logo-swap");tm=setTimeout(()=>{requestAnimationFrame(()=>logo.classList.remove("tp-logo-swap"))},90)},true)})();/*END_LOGO_COLOR_FADE*/
/*TP_EXTRAS*/(()=>{const K="tp_extras_v2",def={bgOpOn:true,bgOp:1,glow:false,glowSize:380,clock:false,slash:true,bootSync:true,reduced:true};let cfg={...def};try{cfg={...def,...JSON.parse(localStorage.getItem(K)||"{}")}}catch{}const save=()=>{try{localStorage.setItem(K,JSON.stringify(cfg))}catch{}};const T={ru:{bgOp:"Яркость фона",glow:"Подсветка курсора",clock:"Дата и время",slash:"Быстрый поиск",slashTip:"Нажатие клавиши / сразу переносит курсор в строку поиска.",sync:"Сохранять выделение",syncTip:"После обновления страницы (F5) оставляет выбранный акцент и активные кнопки без сброса.",rm:"Плавный режим",rmTip:"Учитывает системную настройку уменьшения анимаций в Windows и браузере.",reset:"Сбросить оформление",on:"Вкл",off:"Выкл",loc:"ru-RU"},en:{bgOp:"Background opacity",glow:"Cursor glow",clock:"Date & time",slash:"Quick search",slashTip:"Pressing / focuses the search bar when not typing.",sync:"Keep selection",syncTip:"Keeps the selected accent and active buttons in sync after reload (F5).",rm:"Reduced motion",rmTip:"Follows your system reduced-motion setting in Windows and the browser.",reset:"Reset appearance",on:"On",off:"Off",loc:"en-US"}};const getLang=()=>{const hl=(document.documentElement.lang||"").toLowerCase();if(hl.startsWith("en"))return"en";if(hl.startsWith("ru"))return"ru";const btn=[...document.querySelectorAll(".ai-drawer button,[role=button]")].find(b=>/^(RU|EN)$/i.test((b.textContent||"").trim())&&(b.classList.contains("active")||b.classList.contains("is-active")||b.getAttribute("aria-pressed")==="true"));if(btn)return btn.textContent.trim().toLowerCase()==="en"?"en":"ru";const txt=document.querySelector(".ai-drawer")?.textContent||"";if(/Appearance|Theme|Shortcuts/i.test(txt)&&!/Оформление|Ярлыки/.test(txt))return"en";return"ru"};const st=document.createElement("style");st.id="tp-extras-style";st.textContent=":root{--tp-bg-op:1;--tp-mx:50vw;--tp-my:40vh;--tp-glow-sz:380px}.ai-drawer{overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.22) transparent}.ai-drawer::-webkit-scrollbar{width:6px}.ai-drawer::-webkit-scrollbar-thumb{background:rgba(255,255,255,.22);border-radius:999px}#cnt-plus-backdrop-layer{opacity:var(--tp-bg-op)!important;transition:opacity .22s ease!important}#tp-cursor-glow{position:fixed;inset:0;pointer-events:none;z-index:1;opacity:0;transition:opacity .25s ease;background:radial-gradient(var(--tp-glow-sz) circle at var(--tp-mx) var(--tp-my),color-mix(in srgb,var(--cnt-plus-accent,var(--nt-accent,#8ab4f8)) 15%,transparent),transparent 70%)}body.tp-glow-on #tp-cursor-glow{opacity:1}#tp-clock{position:relative;z-index:2;text-align:center;margin:0 auto 10px;font-variant-numeric:tabular-nums;user-select:none;opacity:1;transform:translateY(0);filter:blur(0);transition:opacity .22s cubic-bezier(.22,1,.36,1),transform .22s cubic-bezier(.22,1,.36,1),filter .22s cubic-bezier(.22,1,.36,1)}body.tp-clock-off #tp-clock{opacity:0;transform:translateY(-6px);filter:blur(4px);pointer-events:none;height:0;margin:0;overflow:hidden}#tp-clock .tp-time{font-size:34px;font-weight:600;letter-spacing:-.5px;color:#e8eaed;line-height:1.1}#tp-clock .tp-date{font-size:12.5px;color:#9aa0a6;margin-top:2px;text-transform:capitalize}body.nt-light #tp-clock .tp-time{color:#1f232b}body.nt-light #tp-clock .tp-date{color:#525a68}#tp-extras-box{margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.08);display:flex;flex-direction:column;gap:7px;font-size:12px;color:#9aa0a6}.tp-ex-row{display:flex;align-items:center;justify-content:space-between;gap:8px}.tp-ex-lbl{display:inline-flex;align-items:center;gap:5px;min-width:0}.tp-ex-right{display:flex;align-items:center;gap:6px;flex-shrink:0}.tp-ex-btn{padding:4px 9px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:transparent;color:#e8eaed;font-size:11.5px;cursor:pointer;transition:border-color .16s,background .16s}.tp-ex-btn.on{border-color:var(--cnt-plus-accent,var(--nt-accent,#8ab4f8));background:var(--cnt-plus-accent-soft,rgba(138,180,248,.16))}.tp-info{position:relative;display:inline-flex;align-items:center;justify-content:center;width:14px;height:14px;border-radius:50%;border:1px solid rgba(255,255,255,.28);color:#9aa0a6;font-size:9.5px;font-style:italic;font-weight:600;line-height:1;cursor:help;flex-shrink:0}.tp-info:hover,.tp-info:focus{border-color:var(--cnt-plus-accent,var(--nt-accent,#8ab4f8));color:#fff;outline:none}.tp-info::after{content:attr(data-tip);position:fixed;left:22px;bottom:18px;width:260px;padding:8px 10px;border-radius:10px;background:rgba(20,22,28,.96);border:1px solid color-mix(in srgb,var(--cnt-plus-accent,var(--nt-accent,#8ab4f8)) 55%,rgba(255,255,255,.14));color:#e8eaed;font-size:11.5px;font-style:normal;font-weight:400;line-height:1.35;box-shadow:0 8px 24px rgba(0,0,0,.45);opacity:0;pointer-events:none;transform:translateY(4px);transition:opacity .15s ease,transform .15s ease;z-index:9999}.tp-info:hover::after,.tp-info:focus::after{opacity:1;transform:translateY(0)}@media (prefers-reduced-motion:reduce){body.tp-rm-on *,body.tp-rm-on *::before,body.tp-rm-on *::after{animation-duration:.01ms!important;transition-duration:.01ms!important}body.tp-rm-on #tp-cursor-glow{display:none!important}}";document.head.appendChild(st);const glow=document.createElement("div");glow.id="tp-cursor-glow";document.body.appendChild(glow);const clk=document.createElement("div");clk.id="tp-clock";clk.innerHTML="<div class=tp-time></div><div class=tp-date></div>";const tick=()=>{const t=T[getLang()];const d=new Date();clk.firstChild.textContent=d.toLocaleTimeString(t.loc,{hour:"2-digit",minute:"2-digit"});clk.lastChild.textContent=d.toLocaleDateString(t.loc,{weekday:"short",day:"numeric",month:"long"})};tick();setInterval(tick,15000);const placeClock=()=>{const logo=document.querySelector(".logo");if(logo&&logo.parentNode&&!document.getElementById("tp-clock"))logo.parentNode.insertBefore(clk,logo)};let curLang="";const applyI18n=()=>{const l=getLang(),t=T[l];const box=document.getElementById("tp-extras-box");if(box){const q=k=>box.querySelector("[data-tp-t="+k+"]");const tip=k=>box.querySelector("[data-tp-tip="+k+"]");["bgOp","glow","clock","slash","sync","rm","reset"].forEach(k=>{const el=q(k);if(el)el.textContent=t[k]});["slash","sync","rm"].forEach(k=>{const el=tip(k);if(el)el.setAttribute("data-tip",t[k+"Tip"])})}if(l!==curLang){curLang=l;tick()}};const setBtn=(id,on)=>{const b=document.getElementById(id);if(!b)return;const t=T[getLang()];b.classList.toggle("on",!!on);b.textContent=on?t.on:t.off};const applyExtras=()=>{applyI18n();document.documentElement.style.setProperty("--tp-bg-op",cfg.bgOpOn?String(cfg.bgOp):"1");document.documentElement.style.setProperty("--tp-glow-sz",String(cfg.glowSize)+"px");document.body.classList.toggle("tp-clock-off",!cfg.clock);document.body.classList.toggle("tp-glow-on",!!cfg.glow);document.body.classList.toggle("tp-rm-on",!!cfg.reduced);const r=document.getElementById("tpBgOpRange");if(r){r.value=String(Math.round(cfg.bgOp*100));r.disabled=!cfg.bgOpOn;r.style.opacity=cfg.bgOpOn?"1":".45"}const gs=document.getElementById("tpGlowSzRange");if(gs){gs.value=String(cfg.glowSize);gs.disabled=!cfg.glow;gs.style.opacity=cfg.glow?"1":".45"}setBtn("tpBgOpBtn",cfg.bgOpOn);setBtn("tpGlowBtn",cfg.glow);setBtn("tpClkBtn",cfg.clock);setBtn("tpSlashBtn",cfg.slash);setBtn("tpSyncBtn",cfg.bootSync);setBtn("tpRmBtn",cfg.reduced)};const syncBoot=()=>{if(!cfg.bootSync)return;const act=document.querySelector(".nt-swatch.active");const c=getComputedStyle(document.documentElement).getPropertyValue("--cnt-plus-accent").trim()||(act&&(act.dataset.color||getComputedStyle(act).backgroundColor));if(c){document.documentElement.style.setProperty("--nt-accent",c,"important");document.documentElement.style.setProperty("--cnt-plus-accent",c)}document.querySelectorAll(".cnt-plus-grid-capsule").forEach(cap=>{const on=cap.querySelector(".is-active, .active");if(on){cap.querySelectorAll("button,[role=button]").forEach(x=>{const f=x===on;x.classList.toggle("active",f);x.classList.toggle("is-active",f)})}})};const info=(k)=>"<span class=tp-info tabindex=0 data-tp-tip="+k+">i</span>";const mountUI=()=>{const host=document.getElementById("ntCustBox")||[...document.querySelectorAll(".nt-cust-box,.ai-drawer div")].find(x=>/Размер лого|Logo size/i.test(x.textContent||"")&&/Палитра|Palette/i.test(x.textContent||""));if(!host){return}if(document.getElementById("tp-extras-box")){applyExtras();return}const box=document.createElement("div");box.id="tp-extras-box";box.innerHTML="<div class=tp-ex-row><span class=tp-ex-lbl data-tp-t=bgOp></span><div class=tp-ex-right><input id=tpBgOpRange type=range min=20 max=100 value=100 style=width:72px><button id=tpBgOpBtn type=button class=tp-ex-btn></button></div></div><div class=tp-ex-row><span class=tp-ex-lbl><span data-tp-t=glow></span></span><div class=tp-ex-right><input id=tpGlowSzRange type=range min=40 max=720 step=10 value=380 style=width:72px><button id=tpGlowBtn type=button class=tp-ex-btn></button></div></div><div class=tp-ex-row><span class=tp-ex-lbl data-tp-t=clock></span><button id=tpClkBtn type=button class=tp-ex-btn></button></div><div class=tp-ex-row><span class=tp-ex-lbl><span data-tp-t=slash></span>"+info("slash")+"</span><button id=tpSlashBtn type=button class=tp-ex-btn></button></div><div class=tp-ex-row><span class=tp-ex-lbl><span data-tp-t=sync></span>"+info("sync")+"</span><button id=tpSyncBtn type=button class=tp-ex-btn></button></div><div class=tp-ex-row><span class=tp-ex-lbl><span data-tp-t=rm></span>"+info("rm")+"</span><button id=tpRmBtn type=button class=tp-ex-btn></button></div><button id=tpResetTheme type=button class=tp-ex-btn style=width:100% data-tp-t=reset></button>";host.appendChild(box);box.querySelector("#tpBgOpRange").addEventListener("input",e=>{cfg.bgOp=Math.max(.2,Math.min(1,+e.target.value/100));save();applyExtras()});box.querySelector("#tpGlowSzRange").addEventListener("input",e=>{cfg.glowSize=Math.max(40,Math.min(720,+e.target.value));save();applyExtras()});const bind=(id,key)=>box.querySelector(id).addEventListener("click",()=>{cfg[key]=!cfg[key];save();applyExtras();if(key==="bootSync"&&cfg.bootSync)syncBoot()});bind("#tpBgOpBtn","bgOpOn");bind("#tpGlowBtn","glow");bind("#tpClkBtn","clock");bind("#tpSlashBtn","slash");bind("#tpSyncBtn","bootSync");bind("#tpRmBtn","reduced");box.querySelector("#tpResetTheme").addEventListener("click",()=>{cfg={...def};save();Object.keys(localStorage).forEach(k=>{if(/cnt[-_]?plus|theme[-_]?plus|tp_extras/i.test(k))localStorage.removeItem(k)});location.reload()});applyExtras()};document.addEventListener("click",e=>{if(e.target.closest("button,[role=button]"))setTimeout(applyExtras,20)},true);let tpRaf=0,tpE=null;addEventListener("mousemove",e=>{if(!cfg.glow)return;tpE=e;if(tpRaf)return;tpRaf=requestAnimationFrame(()=>{tpRaf=0;if(!tpE||!cfg.glow||(cfg.reduced&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;document.documentElement.style.setProperty("--tp-mx",tpE.clientX+"px");document.documentElement.style.setProperty("--tp-my",tpE.clientY+"px")})},{passive:true});document.addEventListener("keydown",e=>{if(!cfg.slash||e.key!=="/"||e.ctrlKey||e.metaKey||e.altKey)return;const a=document.activeElement;if(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.isContentEditable))return;const inp=document.querySelector(".search-box input");if(inp){e.preventDefault();inp.focus()}});placeClock();mountUI();applyExtras();setTimeout(()=>{placeClock();mountUI();syncBoot();applyExtras()},120);setInterval(mountUI,300)})();/*END_TP_EXTRAS*/
/*TP_PLUS_I18N*/(()=>{const M=[["Сетка","Grid"],["Сияние","Aurora"],["Шум","Grain"],["Палитра","Palette"],["Графит","Graphite"],["OLED","OLED"],["Полночь","Midnight"],["Тёплая","Warm"],["Лес","Forest"],["Слива","Plum"]];const isEn=()=>{const hl=(document.documentElement.lang||"").toLowerCase();if(hl.startsWith("en"))return true;if(hl.startsWith("ru"))return false;const txt=document.querySelector(".ai-drawer")?.textContent||"";return /Appearance|Logo size|Backdrop/i.test(txt)};const sync=()=>{const en=isEn();const root=document.querySelector(".ai-drawer")||document.body;root.querySelectorAll("button,span,div,label").forEach(el=>{if(el.children.length>0)return;const raw=(el.textContent||"").trim();if(!raw)return;const pair=M.find(p=>p[0]===raw||p[1]===raw||(raw.endsWith("...")&&p[0].startsWith(raw.slice(0,-3))));if(!pair)return;if(!el.dataset.tpRu)el.dataset.tpRu=pair[0];if(!el.dataset.tpEn)el.dataset.tpEn=pair[1];const want=en?el.dataset.tpEn:el.dataset.tpRu;if(el.textContent!==want)el.textContent=want;if(el.title===pair[0]||el.title===pair[1])el.title=want})};sync();setInterval(sync,250);document.addEventListener("click",()=>setTimeout(sync,30),true)})();/*END_TP_PLUS_I18N*/
