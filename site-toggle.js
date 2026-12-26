(() => {
  const host = location.hostname.toLowerCase();
  const path = location.pathname.toLowerCase();
  let id = "";
  if (host.includes("wikipedia.org")) id = "wiki";
  else if (host.includes("youtube.com")) id = "youtube";
  else if (host.startsWith("mail.")) id = "gmail";
  else if (host.startsWith("drive.")) id = "drive";
  else if (host.startsWith("translate.")) id = "translate";
  else if (host.startsWith("photos.")) id = "photos";
  else if (host.startsWith("calendar.")) id = "calendar";
  else if (host.startsWith("gemini.")) id = "gemini";
  else if (host.startsWith("maps.") || path.startsWith("/maps")) id = "maps";
  else if (host.startsWith("images.") || path.startsWith("/imghp")) id = "images";
  else if (host.includes("google.")) id = "search";

  const shouldToneNeutral = ["drive", "gmail", "photos", "calendar", "gemini", "maps"].includes(id);

  function isNeutralDark(bg) {
    const m = String(bg || "").match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/);
    if (!m) return false;
    const r = +m[1], g = +m[2], b = +m[3];
    const a = m[4] === undefined ? 1 : +m[4];
    if (a < 0.6) return false;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    return max <= 42 && (max - min) <= 5;
  }

  function harmonizeSurfaces() {
    if (!shouldToneNeutral || document.documentElement.hasAttribute("data-nt-off")) return;
    const nodes = document.querySelectorAll("div, main, section, aside, nav, header, table, tr");
    for (const el of nodes) {
      if (el.dataset.ntSurf) continue;
      const cs = getComputedStyle(el);
      if (!isNeutralDark(cs.backgroundColor)) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < 40 || rect.height < 28) continue;
      const isMainArea = rect.width >= window.innerWidth * 0.45 && rect.height >= 220;
      el.style.setProperty("background-color", isMainArea ? "#242730" : "#1c1e24", "important");
      el.dataset.ntSurf = "1";
    }
  }

  if (!id || !window.chrome || !chrome.storage || !chrome.storage.local) {
    if (shouldToneNeutral) {
      window.addEventListener("DOMContentLoaded", harmonizeSurfaces, { once: true });
    }
    return;
  }

  chrome.storage.local.get(["ntDisabledSites"], (res) => {
    const off = Array.isArray(res && res.ntDisabledSites) ? res.ntDisabledSites : [];
    if (off.includes(id)) {
      document.documentElement.setAttribute("data-nt-off", "1");
      return;
    }
    if (shouldToneNeutral) {
      const start = () => {
        harmonizeSurfaces();
        let t = 0;
        new MutationObserver(() => {
          clearTimeout(t);
          t = setTimeout(harmonizeSurfaces, 180);
        }).observe(document.documentElement, { childList: true, subtree: true });
      };
      if (document.body) start();
      else window.addEventListener("DOMContentLoaded", start, { once: true });
    }
  });
})();
;(() => {
  const host = location.hostname.toLowerCase();
  const path = location.pathname.toLowerCase();
  const isMaps = host.startsWith("maps.") || path.startsWith("/maps");
  if (!isMaps) return;

  function applyMapsDark() {
    if (document.documentElement.hasAttribute("data-nt-off")) {
      document.documentElement.removeAttribute("data-nt-maps-dark");
      document.getElementById("ntMapsDarkStyle")?.remove();
      return;
    }
    document.documentElement.setAttribute("data-nt-maps-dark", "1");
    if (document.getElementById("ntMapsDarkStyle")) return;

    const st = document.createElement("style");
    st.id = "ntMapsDarkStyle";
    st.textContent =
      "html[data-nt-maps-dark], html[data-nt-maps-dark] body {" +
        "background: #1c1e24 !important;" +
        "color: #e8eaed !important;" +
        "color-scheme: dark !important;" +
      "}" +
      "html[data-nt-maps-dark] canvas {" +
        "filter: invert(0.92) hue-rotate(180deg) saturate(0.55) brightness(0.84) contrast(0.96) !important;" +
      "}" +
      "html[data-nt-maps-dark] #searchbox," +
      "html[data-nt-maps-dark] #searchbox > div," +
      "html[data-nt-maps-dark] #searchbox form," +
      "html[data-nt-maps-dark] form[role='search']," +
      "html[data-nt-maps-dark] [role='dialog']," +
      "html[data-nt-maps-dark] [role='listbox']," +
      "html[data-nt-maps-dark] [role='menu'] {" +
        "background: #242730 !important;" +
        "background-color: #242730 !important;" +
        "color: #e8eaed !important;" +
        "border-color: rgba(255, 255, 255, 0.12) !important;" +
      "}" +
      "html[data-nt-maps-dark] #searchbox {" +
        "border-radius: 24px !important;" +
        "box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45) !important;" +
      "}" +
      "html[data-nt-maps-dark] input," +
      "html[data-nt-maps-dark] textarea {" +
        "background: transparent !important;" +
        "color: #e8eaed !important;" +
        "caret-color: #8ab4f8 !important;" +
      "}" +
      "html[data-nt-maps-dark] input::placeholder {" +
        "color: #9aa0a6 !important;" +
      "}" +
      "html[data-nt-maps-dark] button," +
      "html[data-nt-maps-dark] button > div," +
      "html[data-nt-maps-dark] button > span," +
      "html[data-nt-maps-dark] [role='button']," +
      "html[data-nt-maps-dark] [role='button'] > div {" +
        "background-color: #242730 !important;" +
        "color: #e8eaed !important;" +
        "border-color: rgba(255, 255, 255, 0.1) !important;" +
      "}" +
      "html[data-nt-maps-dark] button:hover," +
      "html[data-nt-maps-dark] button:hover > div," +
      "html[data-nt-maps-dark] [role='button']:hover {" +
        "background-color: #2f333f !important;" +
      "}" +
      "html[data-nt-maps-dark] [role='navigation']," +
      "html[data-nt-maps-dark] [role='main'] {" +
        "background: #1c1e24 !important;" +
        "color: #e8eaed !important;" +
        "border-color: rgba(255, 255, 255, 0.08) !important;" +
      "}" +
      "html[data-nt-maps-dark] [role='navigation'] button," +
      "html[data-nt-maps-dark] [role='navigation'] button > div," +
      "html[data-nt-maps-dark] [role='navigation'] button > span," +
      "html[data-nt-maps-dark] [role='navigation'] [role='button'] {" +
        "background: transparent !important;" +
        "border-color: transparent !important;" +
        "font-size: 10px !important;" +
      "}" +
      "html[data-nt-maps-dark] .scene-footer," +
      "html[data-nt-maps-dark] .scene-footer *," +
      "html[data-nt-maps-dark] [class*='footer'] {" +
        "background: rgba(24, 26, 32, 0.85) !important;" +
        "color: #9aa0a6 !important;" +
      "}" +
      "html[data-nt-maps-dark] span," +
      "html[data-nt-maps-dark] p," +
      "html[data-nt-maps-dark] h1," +
      "html[data-nt-maps-dark] h2," +
      "html[data-nt-maps-dark] h3 {" +
        "color: #e8eaed;" +
      "}";
    (document.head || document.documentElement).appendChild(st);
  }

  applyMapsDark();
  new MutationObserver(applyMapsDark).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-nt-off"]
  });
})();
;(() => {
  const host = location.hostname.toLowerCase();
  const path = location.pathname.toLowerCase();
  if (!(host.startsWith("maps.") || path.startsWith("/maps"))) return;

  function isBrightBg(bg) {
    const m = String(bg || "").match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/);
    if (!m) return false;
    const r = +m[1], g = +m[2], b = +m[3];
    const a = m[4] === undefined ? 1 : +m[4];
    return a >= 0.65 && r >= 205 && g >= 205 && b >= 205;
  }

  function darkenMapsPopups() {
    if (!document.documentElement.hasAttribute("data-nt-maps-dark")) return;
    const nodes = document.querySelectorAll("div, form, ul, li, section, aside");
    for (const el of nodes) {
      if (el.dataset.ntMapFixed) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < 18 || rect.height < 16) continue;
      const cs = getComputedStyle(el);
      if (isBrightBg(cs.backgroundColor)) {
        const isBigCard = rect.height >= 120 && rect.width >= 200;
        el.style.setProperty("background-color", isBigCard ? "#1e2129" : "#242730", "important");
        el.style.setProperty("color", "#e8eaed", "important");
        el.style.setProperty("border-color", "rgba(255,255,255,0.1)", "important");
        el.dataset.ntMapFixed = "1";
      }
    }
  }

  const start = () => {
    darkenMapsPopups();
    let t = 0;
    new MutationObserver(() => {
      clearTimeout(t);
      t = setTimeout(darkenMapsPopups, 90);
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style"] });
  };

  if (document.body) start();
  else window.addEventListener("DOMContentLoaded", start, { once: true });
})();
