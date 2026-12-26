(() => {
  const root = document.documentElement;
  try {
    if (localStorage.getItem("google_nt_light_v1") === "1") {
      root.style.backgroundColor = "#eef1f6";
    } else {
      root.style.backgroundColor = "#1c1e24";
    }
  } catch {}
  setTimeout(() => root.setAttribute("data-nt-ready", "1"), 250);
})();
