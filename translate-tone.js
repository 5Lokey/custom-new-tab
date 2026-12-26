(() => {
  if (document.documentElement.hasAttribute('data-nt-off')) return;
  const st = document.createElement("style");
  st.textContent =
    "nav::before, nav::after, [role='tablist']::before, [role='tablist']::after," +
    "c-wiz div[style*='gradient'], c-wiz span[style*='gradient'] {" +
      "background: transparent !important;" +
      "background-image: none !important;" +
    "}";
  (document.head || document.documentElement).appendChild(st);

  const isNeutralDark = (bg) => {
    const m = String(bg || "").match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/);
    if (!m) return false;
    const r = +m[1], g = +m[2], b = +m[3];
    const a = m[4] === undefined ? 1 : +m[4];
    if (a < 0.5) return false;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    return max <= 46 && (max - min) <= 5;
  };

  function paint() {
    const els = document.querySelectorAll("div, span, section, main, nav, header, footer");
    for (const el of els) {
      if (el.dataset.ntToned) continue;
      const cs = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      if (cs.backgroundImage && cs.backgroundImage.includes("gradient")) {
        el.style.setProperty("background", "transparent", "important");
        el.style.setProperty("background-image", "none", "important");
        el.dataset.ntToned = "1";
        continue;
      }

      if (!isNeutralDark(cs.backgroundColor)) continue;

      const isCard = rect.height >= 140 && rect.height <= 520 && rect.width >= 260 && rect.width <= 760;
      if (rect.width <= 64 && rect.height <= 90) {
        el.style.setProperty("background-color", "transparent", "important");
        el.style.setProperty("border-color", "rgba(255,255,255,0.08)", "important");
      } else {
        el.style.setProperty("background-color", isCard ? "#242730" : "#1c1e24", "important");
      }
      el.dataset.ntToned = "1";
    }
  }

  paint();
  let t = 0;
  new MutationObserver(() => {
  if (document.documentElement.hasAttribute('data-nt-off')) return;
    clearTimeout(t);
    t = setTimeout(paint, 120);
  }).observe(document.documentElement, { childList: true, subtree: true });
})();