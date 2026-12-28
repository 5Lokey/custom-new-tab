const G = "https://www." + "google" + ".com";
const SUG = "https://suggestqueries." + "google" + ".com/complete/search";
const FAV = "https://t1." + "gstatic" + ".com/faviconV2";
const STORAGE_KEY = "google_nt_shortcuts_v2";
const RECENT_KEY = "google_nt_ai_recent_v1";
const HIDDEN_KEY = "google_nt_ai_hidden_v1";
const SVG_NS = "http://www." + "w3" + ".org/2000/svg";
const TAB_ICON_SVG =
  '<svg xmlns="' + SVG_NS + '" viewBox="0 0 24 24">' +
  '<path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46c-.28 1.5-1.12 2.77-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.83z"/>' +
  '<path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.87-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.11A12 12 0 0 0 12 24z"/>' +
  '<path fill="#FBBC05" d="M5.27 14.29A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.37-2.29V6.6H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.4l4-3.11z"/>' +
  '<path fill="#EA4335" d="M12 4.75c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.6l4 3.11c.95-2.85 3.6-4.96 6.73-4.96z"/>' +
  "</svg>";
document.querySelectorAll('link[rel*="icon"]').forEach((el) => el.remove());
const faviconLink = document.createElement("link");
faviconLink.rel = "icon";
faviconLink.type = "image/svg+xml";
faviconLink.href = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(TAB_ICON_SVG);
document.head.appendChild(faviconLink);
let items = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let localRecent = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
const hiddenQueries = new Set(JSON.parse(localStorage.getItem(HIDDEN_KEY) || "[]"));
let historyRecent = [];
const grid = document.getElementById("grid");
const searchWrap = document.getElementById("searchWrap");
const queryInput = document.getElementById("queryInput");
const searchForm = document.getElementById("searchForm");
const suggestionsList = document.getElementById("suggestionsList");
const aiBtn = document.getElementById("aiBtn");
const kbdBtn = document.getElementById("kbdBtn");
const voiceBtn = document.getElementById("voiceBtn");
const lensBtn = document.getElementById("lensBtn");
const uploadTrigger = document.getElementById("uploadTrigger");
const lensFile = document.getElementById("lensFile");
const lensUploadForm = document.getElementById("lensUploadForm");
const appsBtn = document.getElementById("appsBtn");
const appsMenu = document.getElementById("appsMenu");
const railGoogle = document.getElementById("railGoogle");
const railLabs = document.getElementById("railLabs");
const modalBg = document.getElementById("modalBg");
const modalTitle = document.getElementById("modalTitle");
const scName = document.getElementById("scName");
const scUrl = document.getElementById("scUrl");
const scIconFile = document.getElementById("scIconFile");
const scDelete = document.getElementById("scDelete");
const scCancel = document.getElementById("scCancel");
const scSave = document.getElementById("scSave");
let editIndex = -1, dragIndex = -1, pendingCustomIcon = "", activeSuggestion = -1;
let currentSuggestions = [], activeController = null, suggestionsAllowed = false;
const suggestCache = new Map();
queryInput.removeAttribute("autofocus");
if (document.activeElement === queryInput) queryInput.blur();
const KNOWN_DOMAINS = ["google.com", "youtube.com", "github.com", "reddit.com", "wikipedia.org", "twitch.tv", "discord.com", "telegram.org", "vk.com", "yandex.ru", "chatgpt.com", "google.com", "google.com", "google.com", "google.com", "google.com"];
const faviconUrl = (origin, size) => FAV + "?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=" + encodeURIComponent(origin) + "&size=" + (size || 64);
searchForm.action = G + "/search";
lensUploadForm.action = G + "/searchbyimage/upload";
lensUploadForm.method = "post";
lensUploadForm.enctype = "multipart/form-data";
const sbiInput = document.createElement("input");
sbiInput.type = "hidden"; sbiInput.name = "sbisrc"; sbiInput.value = navigator.userAgent;
lensUploadForm.appendChild(sbiInput);
if (railLabs) {
  railLabs.href = G + "/search?udm=50";
  railLabs.title = "Новый чат";
  railLabs.setAttribute("aria-label", "Новый чат");
  railLabs.innerHTML = '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5"/><path d="M18 3v6M15 6h6"/></svg>';
}
document.getElementById("topMail").href = "https://" + "mail" + "." + "google" + ".com";
document.getElementById("topImages").href = G + "/imghp";
const st = document.createElement("style");
st.textContent = `
:root{color-scheme:dark;--bg-main:#202126;--bg-panel:#272930;--bg-surface:#303238;--bg-hover:#3b3e46;--border-soft:#5c616b;--text-main:#e8eaed;--text-muted:#9aa0a6;--accent-blue:#8ab4f8}
*{scrollbar-width:thin;scrollbar-color:#4a4d55 transparent}
*::-webkit-scrollbar{width:6px;height:6px}*::-webkit-scrollbar-track{background:transparent}*::-webkit-scrollbar-thumb{background:#4a4d55;border-radius:999px}
@keyframes softRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes ambientFadeIn{from{opacity:0;transform:translate(-50%,-50%) scale(.92)}to{opacity:.55;transform:translate(-50%,-50%) scale(1)}}
@keyframes ambientBreath{0%,100%{transform:translate(-50%,-50%) scale(1);opacity:.55}50%{transform:translate(-50%,-50%) scale(1.06);opacity:.8}}
@keyframes aiGlow{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
html,body{background-color:#202126!important}
body{background:var(--bg-main);color:var(--text-main);font-size:14px;overflow-x:hidden;transition:padding-left .24s cubic-bezier(.2,0,0,1)}
body::before{content:"";position:fixed;top:44%;left:50%;width:820px;height:440px;border-radius:50%;background:radial-gradient(circle,rgba(138,180,248,.032) 0%,rgba(197,138,249,.015) 42%,transparent 72%);pointer-events:none;z-index:0;animation:ambientFadeIn 1.4s cubic-bezier(.2,.7,.2,1) both,ambientBreath 10s ease-in-out 1.4s infinite;transition:left .24s cubic-bezier(.2,0,0,1)}
body.drawer-open{padding-left:336px}body.drawer-open::before{left:calc(50% + 158px)}
.left-rail,.topbar,.logo,.search-wrap,.grid{position:relative;z-index:2}
.left-rail{position:fixed;top:18px;left:18px;gap:20px;z-index:15}
.rail-btn,.apps-btn{width:42px;height:42px;transition:background .16s ease,transform .16s ease}
#railGoogle svg{width:28px;height:28px}#railLabs svg,.apps-btn svg{width:23px;height:23px}
.topbar{position:fixed;top:16px;right:22px;z-index:15;gap:20px;font-size:15.5px}
.topbar a{font-size:15.5px;transition:color .16s ease}.topbar a:hover{color:#fff}
.rail-btn:hover,.apps-btn:hover{transform:scale(1.06)}.rail-btn:active,.apps-btn:active{transform:scale(.95)}
.logo{font-size:108px;letter-spacing:-2.5px;margin-bottom:36px;text-shadow:0 6px 24px rgba(0,0,0,.22);animation:softRise .36s cubic-bezier(.2,.7,.2,1) both}
.search-actions{display:none!important}
.search-wrap{width:min(760px,90vw);margin-bottom:38px;animation:softRise .42s cubic-bezier(.2,.7,.2,1) .04s both}
.search-box{height:56px;border-radius:28px;background:rgba(48,50,56,.92);border-color:var(--border-soft);padding:0 12px 0 16px;gap:8px;cursor:text;box-shadow:0 4px 18px rgba(0,0,0,.24);transition:background .18s,border-color .18s,box-shadow .22s}
.search-box:hover{background:#353840;border-color:#707582;box-shadow:0 6px 22px rgba(0,0,0,.36)}
.search-box:focus-within{background:#353840;border-color:rgba(138,180,248,.65);box-shadow:0 8px 28px rgba(0,0,0,.45),0 0 0 3px rgba(138,180,248,.12)}
.search-box input[type="search"]{height:100%;align-self:stretch;line-height:54px;font-size:17px;cursor:text}
.search-wrap.has-suggestions .search-box{border-radius:28px 28px 0 0;border-color:#6b707c;border-bottom-color:rgba(255,255,255,.08);box-shadow:0 10px 28px rgba(0,0,0,.5)}
.tool-btn{width:34px;height:34px;transition:background .16s,color .16s,transform .16s}.tool-btn:hover{transform:scale(1.08)}
.suggestions{top:56px;border-radius:0 0 28px 28px;background:#353840;box-shadow:0 14px 28px rgba(0,0,0,.52)}
.suggestions li{padding:11px 20px;font-size:15.5px;color:var(--text-main)}
.suggestions li span{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.suggestions li.is-history{color:#c58af9}.suggestions li.is-history svg{color:#9aa0a6}
.suggestions li:hover,.suggestions li.active{background:#424650}
.ai-btn{height:38px;padding:0 16px;border-radius:19px;font-size:14px;color:var(--text-main);border:1px solid transparent;background:linear-gradient(#23252c,#23252c) padding-box,linear-gradient(120deg,#5c616b,#8ab4f8,#c58af9,#5c616b) border-box;background-size:100% 100%,260% 260%;animation:aiGlow 7s ease infinite;transition:transform .16s,box-shadow .2s,color .16s}
.ai-btn:hover{color:#fff;transform:translateY(-1px);box-shadow:0 4px 14px rgba(138,180,248,.22)}
.grid{max-width:780px;gap:10px;animation:softRise .48s cubic-bezier(.2,.7,.2,1) .08s both}
.tile{width:126px;padding:14px 8px;border-radius:14px;transition:background .18s,transform .18s,opacity .14s}
.tile:hover{background:rgba(255,255,255,.075);transform:translateY(-2px)}
.tile.dragging{opacity:.42;transform:scale(.95)}
.tile.drag-over{background:rgba(138,180,248,.12);outline:1.5px dashed rgba(138,180,248,.65);outline-offset:-2px}
.icon{width:54px;height:54px;font-size:24px;background:var(--bg-surface);box-shadow:0 2px 10px rgba(0,0,0,.22);transition:background .18s,transform .18s,box-shadow .18s}
.icon img{width:26px;height:26px;pointer-events:none}
.tile:hover .icon{background:#3b3e46;transform:scale(1.06);box-shadow:0 6px 16px rgba(0,0,0,.34)}
.label{font-size:13.5px;max-width:116px}.tile:hover .label{color:#fff}
.apps-menu{display:grid;top:66px;right:22px;width:332px;padding:14px;gap:8px;background:var(--bg-panel);border-color:#18191e;transform-origin:top right;opacity:0;transform:translateY(-8px) scale(.95);visibility:hidden;pointer-events:none;transition:opacity .18s,transform .2s,visibility .2s}
.apps-menu.open{opacity:1;transform:translateY(0) scale(1);visibility:visible;pointer-events:auto}
.apps-menu a{font-size:14px;padding:12px 6px;gap:8px;opacity:0;transform:translateY(4px);transition:background .14s,opacity .18s,transform .18s}
.apps-menu img{width:34px;height:34px}
.apps-menu.open a{opacity:1;transform:translateY(0)}.apps-menu.open a:hover{background:var(--bg-hover);transform:translateY(-1px)}
.modal{background:var(--bg-panel);border-color:var(--border-soft);box-shadow:0 18px 42px rgba(0,0,0,.55)}
.modal h3{font-size:18px}.modal label{font-size:13px}
.modal input[type="text"],.modal input[type="file"]{background:var(--bg-main);border-color:var(--border-soft);color:var(--text-main);font-size:14px}
.btn{font-size:14px;border-color:var(--border-soft);color:var(--accent-blue)}.btn.primary{background:var(--accent-blue);border-color:var(--accent-blue);color:#202126}
.ai-drawer{position:fixed;top:0;left:0;bottom:0;width:324px;background:var(--bg-panel);border-right:1px solid rgba(255,255,255,.06);display:flex;flex-direction:column;padding:22px 16px 20px;transform:translateX(-100%);transition:transform .24s cubic-bezier(.2,0,0,1);z-index:35}
.ai-drawer.open{transform:translateX(0)}
.drawer-head{display:flex;align-items:center;justify-content:space-between;padding:2px 10px 28px}
.drawer-brand{font-size:28px;font-weight:500;color:var(--text-main);letter-spacing:-.5px}
.drawer-action{width:100%;display:flex;align-items:center;gap:14px;padding:13px 12px;border-radius:12px;border:none;background:transparent;color:var(--text-main);font-size:16px;text-align:left;cursor:pointer;text-decoration:none}
.drawer-action:hover{background:var(--bg-hover)}
.drawer-footer{border-top:1px solid rgba(255,255,255,.06);padding-top:8px;display:flex;flex-direction:column;gap:2px}
.drawer-io-row{display:flex;gap:6px;padding:0 2px 4px}
.drawer-io-btn{flex:1;padding:9px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);color:var(--text-muted);font-size:13px;cursor:pointer}
.drawer-io-btn:hover{background:var(--bg-hover);color:var(--text-main);border-color:var(--border-soft)}
.drawer-io-status{padding:2px 10px 6px;font-size:12.5px;color:var(--accent-blue)}
.drawer-filter{width:100%;margin:6px 0 8px;padding:10px 12px;border-radius:12px;border:1px solid var(--border-soft);background:var(--bg-main);color:var(--text-main);font-size:14.5px;outline:none}
.drawer-section{font-size:13.5px;font-weight:500;color:var(--text-muted);padding:22px 12px 10px}
.recent-list{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:4px;margin-bottom:10px}
.recent-row{display:flex;align-items:center;border-radius:12px}.recent-row:hover{background:var(--bg-hover)}
.recent-item{flex:1;min-width:0;padding:11px 12px;border:none;background:transparent;color:#dfe3e8;font-size:15.5px;text-align:left;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.recent-del{border:none;background:transparent;color:var(--text-muted);padding:6px 10px;cursor:pointer;font-size:16px;opacity:0}.recent-row:hover .recent-del{opacity:1}
.recent-empty{padding:8px 12px;font-size:14px;color:var(--text-muted)}
`;
st.textContent += `.search-wrap{z-index:10!important}
.grid{z-index:1!important}
.search-wrap.has-suggestions .search-box{border-radius:28px 28px 0 0!important;border:1px solid #6b707c!important;border-bottom-color:rgba(255,255,255,.08)!important;box-shadow:none!important}
.search-wrap.has-suggestions .suggestions{top:55px!important;left:0!important;right:0!important;border:1px solid #6b707c!important;border-top:none!important;border-radius:0 0 28px 28px!important;background:#353840!important;box-shadow:0 14px 28px rgba(0,0,0,.52)!important;overflow:hidden!important}`;
st.textContent += `@keyframes sugDrop{from{opacity:0;transform:translateY(-6px) scaleY(.97)}to{opacity:1;transform:translateY(0) scaleY(1)}}
.search-wrap.has-suggestions .suggestions{transform-origin:top center;animation:sugDrop .14s cubic-bezier(.2,.7,.2,1) both}`;
document.head.appendChild(st);
document.querySelector(".search-actions")?.remove();
const aiDrawer = document.createElement("nav");
aiDrawer.className = "ai-drawer";
aiDrawer.innerHTML =
  '<div class="drawer-head"><span class="drawer-brand">Google</span><button type="button" class="rail-btn" id="drawerCloseBtn" title="Свернуть панель" style="border:none;background:transparent;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></svg></button></div>' +
  '<button type="button" class="drawer-action" id="newChatBtn"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5"/><path d="M18 3v6M15 6h6"/></svg>Новый чат</button>' +
  '<button type="button" class="drawer-action" id="toggleFilterBtn"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>Поиск цепочек</button>' +
  '<input type="text" class="drawer-filter" id="drawerFilter" placeholder="Поиск по цепочкам..." hidden>' +
  '<div class="drawer-section">Недавние</div><div class="recent-list" id="recentList"></div>' +
  '<div class="drawer-footer"><div class="drawer-io-row"><button type="button" class="drawer-io-btn" id="exportShortcutsBtn">Экспорт JSON</button><button type="button" class="drawer-io-btn" id="importShortcutsBtn">Импорт JSON</button><input type="file" id="importShortcutsFile" accept=".json,application/json" hidden></div><div class="drawer-io-status" id="ioStatus" hidden></div><a class="drawer-action" id="drawerSettings"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="3"/></svg>Настройки</a></div>';
document.body.appendChild(aiDrawer);
const drawerCloseBtn = document.getElementById("drawerCloseBtn");
const newChatBtn = document.getElementById("newChatBtn");
const toggleFilterBtn = document.getElementById("toggleFilterBtn");
const drawerFilter = document.getElementById("drawerFilter");
const recentList = document.getElementById("recentList");
const exportShortcutsBtn = document.getElementById("exportShortcutsBtn");
const importShortcutsBtn = document.getElementById("importShortcutsBtn");
const importShortcutsFile = document.getElementById("importShortcutsFile");
const ioStatus = document.getElementById("ioStatus");
document.getElementById("drawerSettings").href = G + "/preferences";
let statusTimer = null;
function showIoStatus(t) { ioStatus.textContent = t; ioStatus.hidden = false; clearTimeout(statusTimer); statusTimer = setTimeout(() => { ioStatus.hidden = true; }, 2600); }
function normalizeUrl(raw) { const v = String(raw || "").trim(); if (!v) return ""; return v.startsWith("http://") || v.startsWith("https://") ? v : "https://" + v; }
function isDomainLike(v) {
  if (!v || v.includes(" ")) return false;
  const host = v.replace("https://", "").replace("http://", "").split("/")[0];
  const parts = host.split(".");
  return parts.length >= 2 && parts[0].length > 0 && parts[parts.length - 1].length >= 2;
}
exportShortcutsBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(items, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "newtab-shortcuts.json"; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showIoStatus("Сохранено ярлыков: " + items.length);
});
importShortcutsBtn.addEventListener("click", () => { importShortcutsFile.value = ""; importShortcutsFile.click(); });
importShortcutsFile.addEventListener("change", () => {
  const f = importShortcutsFile.files && importShortcutsFile.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const arr = JSON.parse(String(r.result || ""));
      if (!Array.isArray(arr)) throw new Error();
      items = arr.filter((x) => x && typeof x.name === "string" && typeof x.url === "string")
        .map((x) => ({ name: x.name.trim(), url: normalizeUrl(x.url), icon: typeof x.icon === "string" ? x.icon : "" }))
        .filter((x) => x.name && x.url);
      saveItems();
      showIoStatus("Загружено ярлыков: " + items.length);
    } catch { showIoStatus("Неверный формат JSON"); }
  };
  r.readAsText(f, "utf-8");
});
function extractQueryFromHistoryUrl(rawUrl) {
  try {
    const u = new URL(rawUrl);
    if (!u.hostname.includes("google.") || !u.pathname.startsWith("/search")) return "";
    return (u.searchParams.get("q") || "").trim();
  } catch { return ""; }
}
function syncFromBrowserHistory() {
  if (!window.chrome || !chrome.history || !chrome.history.search) { renderRecent(); return; }
  chrome.history.search({ text: "search", startTime: 0, maxResults: 300 }, (res) => {
    const seen = new Set(), col = [];
    (res || []).sort((a, b) => (b.lastVisitTime || 0) - (a.lastVisitTime || 0)).forEach((e) => {
      const q = extractQueryFromHistoryUrl(e.url || ""), k = q.toLowerCase();
      if (q && !seen.has(k) && !hiddenQueries.has(k)) { seen.add(k); col.push(q); }
    });
    historyRecent = col.slice(0, 40);
    renderRecent();
  });
}
function mergedRecentQueries() {
  const seen = new Set(), out = [];
  localRecent.concat(historyRecent).forEach((t) => {
    const c = String(t || "").trim(), k = c.toLowerCase();
    if (c && !seen.has(k) && !hiddenQueries.has(k)) { seen.add(k); out.push(c); }
  });
  return out.slice(0, 40);
}
function setDrawerOpen(open) {
  aiDrawer.classList.toggle("open", open);
  document.body.classList.toggle("drawer-open", open);
  if (open) syncFromBrowserHistory();
}
railGoogle.removeAttribute("href");
railGoogle.title = "Мои запросы и поиск";
railGoogle.addEventListener("click", (e) => { e.preventDefault(); setDrawerOpen(!aiDrawer.classList.contains("open")); });
drawerCloseBtn.addEventListener("click", () => setDrawerOpen(false));
newChatBtn.addEventListener("click", () => { location.href = G + "/search?udm=50"; });
toggleFilterBtn.addEventListener("click", () => {
  drawerFilter.hidden = !drawerFilter.hidden;
  if (!drawerFilter.hidden) drawerFilter.focus(); else { drawerFilter.value = ""; renderRecent(); }
});
function pushRecent(t) {
  const c = t.trim(); if (!c) return;
  const k = c.toLowerCase();
  hiddenQueries.delete(k);
  localStorage.setItem(HIDDEN_KEY, JSON.stringify(Array.from(hiddenQueries)));
  localRecent = localRecent.filter((x) => x.toLowerCase() !== k);
  localRecent.unshift(c);
  if (localRecent.length > 40) localRecent.length = 40;
  localStorage.setItem(RECENT_KEY, JSON.stringify(localRecent));
}
function renderRecent() {
  const f = drawerFilter.value.trim().toLowerCase();
  recentList.innerHTML = "";
  const list = mergedRecentQueries().filter((t) => !f || t.toLowerCase().includes(f));
  if (!list.length) {
    const e = document.createElement("div"); e.className = "recent-empty";
    e.textContent = f ? "Ничего не найдено" : "Пока пусто";
    recentList.appendChild(e); return;
  }
  list.forEach((t) => {
    const row = document.createElement("div"); row.className = "recent-row";
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "recent-item"; btn.textContent = t; btn.title = t;
    btn.addEventListener("click", () => { location.href = G + "/search?udm=50&q=" + encodeURIComponent(t); });
    const del = document.createElement("button"); del.type = "button"; del.className = "recent-del"; del.textContent = "×";
    del.addEventListener("click", (e) => {
      e.stopPropagation();
      const k = t.toLowerCase();
      hiddenQueries.add(k);
      localStorage.setItem(HIDDEN_KEY, JSON.stringify(Array.from(hiddenQueries)));
      localRecent = localRecent.filter((x) => x.toLowerCase() !== k);
      localStorage.setItem(RECENT_KEY, JSON.stringify(localRecent));
      renderRecent();
    });
    row.appendChild(btn); row.appendChild(del); recentList.appendChild(row);
  });
}
drawerFilter.addEventListener("input", renderRecent);
drawerFilter.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && drawerFilter.value.trim()) {
    const q = drawerFilter.value.trim(); pushRecent(q);
    location.href = G + "/search?udm=50&q=" + encodeURIComponent(q);
  } else if (e.key === "Escape") { drawerFilter.hidden = true; drawerFilter.value = ""; renderRecent(); }
});
[
  ["Поиск", G + "/", G],
  ["YouTube", "https://www." + "youtube" + ".com", "https://www." + "youtube" + ".com"],
  ["Карты", G + "/maps", "https://" + "maps" + "." + "google" + ".com"],
  ["Gmail", "https://" + "mail" + "." + "google" + ".com", "https://" + "mail" + "." + "google" + ".com"],
  ["Диск", "https://" + "drive" + "." + "google" + ".com", "https://" + "drive" + "." + "google" + ".com"],
  ["Переводчик", "https://" + "translate" + "." + "google" + ".com", "https://" + "translate" + "." + "google" + ".com"],
  ["Фото", "https://" + "photos" + "." + "google" + ".com", "https://" + "photos" + "." + "google" + ".com"],
  ["Календарь", "https://" + "calendar" + "." + "google" + ".com", "https://" + "calendar" + "." + "google" + ".com"],
  ["Gemini", "https://" + "gemini" + "." + "google" + ".com", "https://" + "gemini" + "." + "google" + ".com"]
].forEach(([name, url, orig]) => {
  const a = document.createElement("a"); a.href = url;
  const img = document.createElement("img"); img.src = faviconUrl(orig, 64); img.alt = "";
  const sp = document.createElement("span"); sp.textContent = name;
  a.appendChild(img); a.appendChild(sp); appsMenu.appendChild(a);
});
function runSearch(raw) {
  const v = (raw !== undefined ? raw : queryInput.value).trim();
  if (!v) return;
  if (isDomainLike(v)) location.href = normalizeUrl(v);
  else { pushRecent(v); location.href = G + "/search?q=" + encodeURIComponent(v); }
}
function hideSuggestions() { currentSuggestions = []; activeSuggestion = -1; suggestionsList.innerHTML = ""; searchWrap.classList.remove("has-suggestions"); }
function getLocalMatches(q) {
  const ql = q.toLowerCase();
  const sr = mergedRecentQueries().filter((t) => t.length <= 64);
  if (!ql) return sr.slice(0, 8).map((text) => ({ text, kind: "history" }));
  const out = [];
  sr.filter((t) => t.toLowerCase().startsWith(ql)).slice(0, 3).forEach((text) => out.push({ text, kind: "history" }));
  if (ql.length >= 2 && !ql.includes(" ")) {
    const d = KNOWN_DOMAINS.find((h) => h.startsWith(ql));
    if (d) out.push({ text: d, kind: "nav" });
  }
  return out;
}
function renderSuggestions(list) {
  if (!suggestionsAllowed) return;
  currentSuggestions = list.map((x) => x.text); activeSuggestion = -1; suggestionsList.innerHTML = "";
  if (!list.length) { searchWrap.classList.remove("has-suggestions"); return; }
  list.forEach((it) => {
    const li = document.createElement("li");
    if (it.kind === "history") li.classList.add("is-history");
    const sp = document.createElement("span"); sp.textContent = it.text;
    li.appendChild(sp);
    li.addEventListener("mousedown", (e) => { e.preventDefault(); queryInput.value = it.text; runSearch(it.text); });
    suggestionsList.appendChild(li);
  });
  searchWrap.classList.add("has-suggestions");
}
function mergeSug(loc, rawList) {
  const seen = new Set();
  const out = [];
  loc.concat(
    (Array.isArray(rawList) ? rawList : []).map((t) => {
      const s = String(t || "").trim();
      return { text: s, kind: isDomainLike(s) ? "nav" : "search" };
    })
  ).forEach((item) => {
    const k = item.text.toLowerCase();
    if (item.text && !seen.has(k)) {
      seen.add(k);
      out.push(item);
    }
  });
  return out.slice(0, 8);
}
async function fetchSuggestions(q) {
  if (!suggestionsAllowed) return;
  if (!q) { renderSuggestions(getLocalMatches("")); return; }
  const loc = getLocalMatches(q);
  renderSuggestions(loc);
  const ck = q.toLowerCase();
  if (suggestCache.has(ck)) {
    renderSuggestions(mergeSug(loc, suggestCache.get(ck)));
    return;
  }
  activeController?.abort();
  activeController = new AbortController();
  try {
    const url = SUG + "?client=firefox&hl=ru&ie=utf-8&oe=utf-8&q=" + encodeURIComponent(q);
    const res = await fetch(url, { signal: activeController.signal });
    if (!res.ok) return;
    const data = await res.json();
    const list = Array.isArray(data && data[1]) ? data[1] : [];
    suggestCache.set(ck, list);
    if (suggestionsAllowed && queryInput.value.trim() === q) {
      renderSuggestions(mergeSug(loc, list));
    }
  } catch {}
}
document.addEventListener("keydown", (e) => {
  if (modalBg.classList.contains("open")) return;
  const tag = document.activeElement ? document.activeElement.tagName : "";
  const editing = tag === "INPUT" || tag === "TEXTAREA";
  if (((e.ctrlKey || e.metaKey) && e.code === "KeyK") || (e.key === "/" && !editing)) {
    e.preventDefault(); suggestionsAllowed = true; queryInput.focus(); queryInput.select(); fetchSuggestions(queryInput.value.trim());
  }
});
searchForm.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button")) return;
  suggestionsAllowed = true;
  if (e.target !== queryInput) { e.preventDefault(); queryInput.focus(); }
  fetchSuggestions(queryInput.value.trim());
});
queryInput.addEventListener("input", () => { suggestionsAllowed = true; fetchSuggestions(queryInput.value.trim()); });
queryInput.addEventListener("blur", () => { suggestionsAllowed = false; activeController?.abort();  });
queryInput.addEventListener("keydown", (e) => {
  const nodes = suggestionsList.querySelectorAll("li");
  if (!nodes.length) return;
  if (e.key === "ArrowDown") { e.preventDefault(); activeSuggestion = (activeSuggestion + 1) % nodes.length; queryInput.value = currentSuggestions[activeSuggestion]; nodes.forEach((n, i) => n.classList.toggle("active", i === activeSuggestion)); }
  else if (e.key === "ArrowUp") { e.preventDefault(); activeSuggestion = activeSuggestion <= 0 ? nodes.length - 1 : activeSuggestion - 1; queryInput.value = currentSuggestions[activeSuggestion]; nodes.forEach((n, i) => n.classList.toggle("active", i === activeSuggestion)); }
  else if (e.key === "Escape") { suggestionsAllowed = false; hideSuggestions(); }
});
function saveItems() { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); render(); }
function openModal(idx) {
  editIndex = idx; scIconFile.value = "";
  if (idx >= 0) { modalTitle.textContent = "Изменить ярлык"; scName.value = items[idx].name; scUrl.value = items[idx].url; pendingCustomIcon = items[idx].icon || ""; scDelete.hidden = false; }
  else { modalTitle.textContent = "Добавить ярлык"; scName.value = ""; scUrl.value = ""; pendingCustomIcon = ""; scDelete.hidden = true; }
  modalBg.classList.add("open"); scName.focus();
}
function render() {
  grid.innerHTML = "";
  items.forEach((it, idx) => {
    const a = document.createElement("a"); a.className = "tile"; a.href = it.url; a.draggable = true;
    a.addEventListener("dragstart", () => { dragIndex = idx; a.classList.add("dragging"); });
    a.addEventListener("dragend", () => { dragIndex = -1; grid.querySelectorAll(".tile").forEach((el) => el.classList.remove("dragging", "drag-over")); });
    a.addEventListener("dragover", (e) => { if (dragIndex >= 0 && dragIndex !== idx) { e.preventDefault(); a.classList.add("drag-over"); } });
    a.addEventListener("dragleave", () => a.classList.remove("drag-over"));
    a.addEventListener("drop", (e) => { e.preventDefault(); a.classList.remove("drag-over"); if (dragIndex >= 0 && dragIndex !== idx) { const [m] = items.splice(dragIndex, 1); items.splice(idx, 0, m); dragIndex = -1; saveItems(); } });
    const icon = document.createElement("div"); icon.className = "icon";
    const img = document.createElement("img");
    if (it.icon) { img.src = it.icon; img.className = "custom"; }
    else { try { img.src = faviconUrl(new URL(it.url).origin, 64); } catch {} }
    icon.appendChild(img);
    const lbl = document.createElement("div"); lbl.className = "label"; lbl.textContent = it.name;
    const eb = document.createElement("button"); eb.type = "button"; eb.className = "edit-btn"; eb.textContent = "⋮";
    eb.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); openModal(idx); });
    a.appendChild(eb); a.appendChild(icon); a.appendChild(lbl); grid.appendChild(a);
  });
  const add = document.createElement("button"); add.type = "button"; add.className = "tile";
  const pi = document.createElement("div"); pi.className = "icon"; pi.textContent = "+";
  const al = document.createElement("div"); al.className = "label"; al.textContent = "Добавить ярлык";
  add.appendChild(pi); add.appendChild(al); add.addEventListener("click", () => openModal(-1)); grid.appendChild(add);
}
scIconFile.addEventListener("change", () => { const f = scIconFile.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { pendingCustomIcon = r.result; }; r.readAsDataURL(f); });
scSave.addEventListener("click", () => { const n = scName.value.trim(), u = normalizeUrl(scUrl.value); if (!n || !u) return; const e = { name: n, url: u, icon: pendingCustomIcon }; if (editIndex >= 0) items[editIndex] = e; else items.push(e); saveItems(); modalBg.classList.remove("open"); });
scDelete.addEventListener("click", () => { if (editIndex >= 0) { items.splice(editIndex, 1); saveItems(); } modalBg.classList.remove("open"); });
scCancel.addEventListener("click", () => modalBg.classList.remove("open"));
modalBg.addEventListener("click", (e) => { if (e.target === modalBg) modalBg.classList.remove("open"); });
searchForm.addEventListener("submit", (e) => { e.preventDefault(); runSearch(); });
kbdBtn.addEventListener("click", () => { suggestionsAllowed = true; queryInput.focus(); fetchSuggestions(queryInput.value.trim()); });
aiBtn.addEventListener("click", () => { const q = queryInput.value.trim(); if (q) pushRecent(q); location.href = G + "/search?udm=50" + (q ? "&q=" + encodeURIComponent(q) : ""); });
uploadTrigger.addEventListener("click", () => lensFile.click());
lensBtn.addEventListener("click", () => lensFile.click());
lensFile.addEventListener("change", () => { if (lensFile.files.length) lensUploadForm.submit(); });
voiceBtn.addEventListener("click", () => { const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { queryInput.focus(); return; } const rec = new SR(); rec.lang = "ru-RU"; rec.onresult = (ev) => runSearch(ev.results[0][0].transcript); rec.start(); });
appsBtn.addEventListener("click", (e) => { e.stopPropagation(); appsMenu.classList.toggle("open"); });
appsMenu.addEventListener("click", (e) => e.stopPropagation());
document.addEventListener("click", () => appsMenu.classList.remove("open"));
syncFromBrowserHistory();
render();

;(() => {
  if (window.__liveSugFix) return;
  window.__liveSugFix = true;
  const inp = document.getElementById("queryInput");
  const ul = document.getElementById("suggestionsList");
  const wrap = document.getElementById("searchWrap");
  if (!inp || !ul || !wrap) return;
  const host1 = "https://" + "suggestqueries" + "." + "google" + ".com/complete/search";
  const host2 = "https://www." + "google" + ".com/complete/search";
  let ctrl = null;

  async function loadLive(q) {
    ctrl?.abort();
    ctrl = new AbortController();
    const qs = "?client=firefox&hl=ru&ie=utf-8&oe=utf-8&q=" + encodeURIComponent(q);
    for (const base of [host1, host2]) {
      try {
        const r = await fetch(base + qs, { signal: ctrl.signal });
        if (!r.ok) continue;
        const j = await r.json();
        const arr = Array.isArray(j && j[1]) ? j[1] : [];
        if (arr.length) return arr.map((x) => String(x || "").trim()).filter(Boolean);
      } catch (e) {
        if (e && e.name === "AbortError") return null;
      }
    }
    return [];
  }

  inp.addEventListener("input", async () => {
    const q = inp.value.trim();
    if (!q) return;
    const remote = await loadLive(q);
    if (!remote || inp.value.trim() !== q || !remote.length) return;
    const seen = new Set();
    const existing = Array.from(ul.querySelectorAll("li span")).map((s) => s.textContent.trim());
    existing.forEach((t) => seen.add(t.toLowerCase()));
    remote.forEach((text) => {
      if (ul.children.length >= 8 || seen.has(text.toLowerCase())) return;
      seen.add(text.toLowerCase());
      const li = document.createElement("li");
      const sp = document.createElement("span");
      sp.textContent = text;
      li.appendChild(sp);
      li.addEventListener("mousedown", (e) => {
        e.preventDefault();
        inp.value = text;
        location.href = "https://www." + "google" + ".com/search?q=" + encodeURIComponent(text);
      });
      ul.appendChild(li);
    });
    if (ul.children.length) wrap.classList.add("has-suggestions");
  });
})();

;(() => {
  const key = "google_nt_shortcuts_v2";
  const cur = JSON.parse(localStorage.getItem(key) || "[]");
  if (Array.isArray(cur) && cur.length > 0) return;
  const gDom = "google" + ".com";
  const defaults = [
    { name: "YouTube",      url: "https://www." + "youtube" + ".com", icon: "" },
    { name: "Steam",        url: "https://steampowered.com",    icon: "" },
    { name: "Gmail",        url: "https://" + "mail." + gDom,         icon: "" },
    { name: "Steam Trader", url: "https://steam-trader.com",          icon: "" },
    { name: "Xone",         url: "https://xone.fun",                  icon: "" },
    { name: "Twitch",       url: "https://twitch.tv",             icon: "" },
    { name: "Socialclub",   url: "https://rockstargames.com", icon: "" },
    { name: "Почта",        url: "https://mail.ru",                   icon: "" },
    { name: "ScrapTF",      url: "https://scrap.tf",                  icon: "" },
    { name: "BackPackTF",   url: "https://backpack.tf",               icon: "" }
  ];
  localStorage.setItem(key, JSON.stringify(defaults));
  location.reload();
})();

;(() => {
  if (window.__scPresetsLoaded) return;
  window.__scPresetsLoaded = true;
  const nameIn = document.getElementById("scName");
  const urlIn = document.getElementById("scUrl");
  if (!nameIn || !urlIn) return;

  const gDom = "google" + ".com";
  const sugUrl = "https://" + "suggestqueries" + "." + gDom + "/complete/search";
  const favBase = "https://t1." + "gstatic" + ".com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&size=32&url=";

  const quick = [
    { name: "YouTube", url: "https://www." + "youtube" + ".com" },
    { name: "Telegram", url: "https://web." + "telegram" + ".org" },
    { name: "VK", url: "https://" + "vk" + ".com" },
    { name: "Twitch", url: "https://www." + "twitch" + ".tv" },
    { name: "GitHub", url: "https://" + "github" + ".com" },
    { name: "ChatGPT", url: "https://" + "chatgpt" + ".com" }
  ];

  const css = document.createElement("style");
  css.textContent =
    ".sc-presets{display:flex;flex-direction:column;gap:4px;margin:8px 0 4px;max-height:190px;overflow-y:auto}" +
    ".sc-site-row{display:flex;align-items:center;gap:10px;width:100%;padding:7px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:#202126;color:#e8eaed;font-size:13px;text-align:left;cursor:pointer;transition:background .14s,border-color .14s}" +
    ".sc-site-row:hover{background:#3b3e46;border-color:#8ab4f8}" +
    ".sc-site-row img{width:18px;height:18px;border-radius:4px;flex-shrink:0}" +
    ".sc-site-meta{display:flex;flex-direction:column;min-width:0;flex:1}" +
    ".sc-site-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:500}" +
    ".sc-site-url{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11.5px;color:#9aa0a6}";
  document.head.appendChild(css);

  const listBox = document.createElement("div");
  listBox.className = "sc-presets";
  urlIn.insertAdjacentElement("afterend", listBox);

  let timer = null;
  let ctrl = null;

  function looksLikeHost(s) {
    if (!s || s.includes(" ")) return false;
    const clean = s.replace(/^https?:\/\//i, "").split("/")[0];
    const parts = clean.split(".");
    return parts.length >= 2 && parts[0].length > 0 && /^[a-zа-яё]{2,10}$/i.test(parts[parts.length - 1]);
  }

  function niceTitle(host) {
    const bare = host.replace(/^www\./i, "").split(".")[0] || host;
    return bare.charAt(0).toUpperCase() + bare.slice(1);
  }

  function renderResults(entries) {
    listBox.innerHTML = "";
    entries.slice(0, 6).forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sc-site-row";
      let origin = item.url;
      try { origin = new URL(item.url).origin; } catch {}
      const img = document.createElement("img");
      img.src = favBase + encodeURIComponent(origin);
      img.alt = "";
      const meta = document.createElement("div");
      meta.className = "sc-site-meta";
      const nm = document.createElement("span");
      nm.className = "sc-site-name";
      nm.textContent = item.name;
      const ur = document.createElement("span");
      ur.className = "sc-site-url";
      ur.textContent = item.url.replace(/^https?:\/\//i, "");
      meta.appendChild(nm);
      meta.appendChild(ur);
      btn.appendChild(img);
      btn.appendChild(meta);
      btn.addEventListener("click", () => {
        nameIn.value = item.name;
        urlIn.value = item.url;
        listBox.innerHTML = "";
      });
      listBox.appendChild(btn);
    });
  }

  function searchHistory(q) {
    return new Promise((resolve) => {
      if (!window.chrome || !chrome.history || !chrome.history.search) {
        resolve([]);
        return;
      }
      chrome.history.search({ text: q, startTime: 0, maxResults: 30 }, (rows) => {
        const out = [];
        (rows || []).forEach((r) => {
          try {
            const u = new URL(r.url || "");
            if (!/^https?:$/.test(u.protocol)) return;
            if (u.hostname.includes("google.") && u.pathname.startsWith("/search")) return;
            const title = (r.title || "").trim() || niceTitle(u.hostname);
            out.push({ name: title.slice(0, 48), url: u.origin });
          } catch {}
        });
        resolve(out);
      });
    });
  }

  async function searchGoogleDomains(q, signal) {
    try {
      const res = await fetch(
        sugUrl + "?client=chrome&hl=ru&ie=utf-8&oe=utf-8&q=" + encodeURIComponent(q),
        { signal }
      );
      if (!res.ok) return [];
      const data = await res.json();
      const texts = Array.isArray(data && data[1]) ? data[1] : [];
      const meta = data && data[4] && typeof data[4] === "object" ? data[4] : {};
      const types = Array.isArray(meta["google:suggesttype"]) ? meta["google:suggesttype"] : [];
      const out = [];
      texts.forEach((raw, idx) => {
        const s = String(raw || "").trim();
        if (types[idx] === "NAVIGATION" || looksLikeHost(s)) {
          const full = /^https?:\/\//i.test(s) ? s : "https://" + s.replace(/^\/+/, "");
          try {
            const u = new URL(full);
            out.push({ name: niceTitle(u.hostname), url: u.origin });
          } catch {}
        }
      });
      return out;
    } catch {
      return [];
    }
  }

  async function runSiteLookup(raw) {
    const q = String(raw || "").trim();
    if (!q) {
      renderResults(quick);
      return;
    }
    ctrl?.abort();
    ctrl = new AbortController();
    const signal = ctrl.signal;

    const [hist, remote] = await Promise.all([
      searchHistory(q),
      searchGoogleDomains(q, signal)
    ]);
    if (signal.aborted) return;

    const combined = [];
    const ql = q.toLowerCase();
    quick.forEach((p) => {
      if (p.name.toLowerCase().includes(ql) || p.url.toLowerCase().includes(ql)) combined.push(p);
    });
    hist.forEach((h) => combined.push(h));
    remote.forEach((r) => combined.push(r));

    const slug = ql.replace(/[^a-z0-9-]/g, "");
    if (slug.length >= 2 && !q.includes(".")) {
      combined.push({ name: niceTitle(slug + ".com"), url: "https://" + slug + ".com" });
      combined.push({ name: niceTitle(slug + ".ru"), url: "https://" + slug + ".ru" });
    }

    const seen = new Set();
    const unique = [];
    combined.forEach((it) => {
      const k = it.url.replace(/\/+$/, "").toLowerCase();
      if (!seen.has(k)) {
        seen.add(k);
        unique.push(it);
      }
    });
    renderResults(unique);
  }

  function schedule(val) {
    clearTimeout(timer);
    timer = setTimeout(() => runSiteLookup(val), 120);
  }

  urlIn.addEventListener("input", () => schedule(urlIn.value));
  nameIn.addEventListener("input", () => {
    if (!urlIn.value.trim()) schedule(nameIn.value);
  });
  urlIn.addEventListener("focus", () => runSiteLookup(urlIn.value || nameIn.value));
  renderResults(quick);
})();

;(() => {
  if (window.__uiPolishAnim) return;
  window.__uiPolishAnim = true;

  const css = document.createElement("style");
  css.textContent =
    "@keyframes sugHide{from{opacity:1;transform:translateY(0) scaleY(1)}to{opacity:0;transform:translateY(-6px) scaleY(.97)}}" +
    ".search-wrap.closing-suggestions .suggestions{border-color:#5c616b!important;box-shadow:none!important;display:block!important;transform-origin:top center;animation:sugHide .11s cubic-bezier(.4,0,.2,1) forwards;pointer-events:none;border:1px solid #6b707c!important;border-top:none!important;border-radius:0 0 28px 28px!important;background:#353840!important;box-shadow:0 14px 28px rgba(0,0,0,.52)!important;overflow:hidden!important}" +
    ".search-wrap.closing-suggestions .search-box{border-radius:28px!important;border:1px solid #5c616b!important;box-shadow:0 4px 18px rgba(0,0,0,.24)!important;transition:none!important}" +
    "#modalBg{display:flex!important;z-index:100!important;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .18s cubic-bezier(.2,.7,.2,1),visibility .18s}" +
    "#modalBg.open{opacity:1;visibility:visible;pointer-events:auto}" +
    "#modalBg .modal{transform:translateY(10px) scale(.96);opacity:0;transition:transform .2s cubic-bezier(.2,.7,.2,1),opacity .18s cubic-bezier(.2,.7,.2,1)}" +
    "#modalBg.open .modal{transform:translateY(0) scale(1);opacity:1}";
  document.head.appendChild(css);

  const wrap = document.getElementById("searchWrap");
  const ul = document.getElementById("suggestionsList");
  const form = document.getElementById("searchForm");
  let closeTimer = null;

  function collapseSuggestionsNow() {
    if (!wrap || !ul) return;
    if (!wrap.classList.contains("has-suggestions") || wrap.classList.contains("closing-suggestions")) return;
    clearTimeout(closeTimer);
    wrap.classList.add("closing-suggestions");
    closeTimer = setTimeout(() => {
      wrap.classList.remove("has-suggestions", "closing-suggestions");
      ul.innerHTML = "";
    }, 110);
  }

  document.addEventListener("pointerdown", (e) => {
    if (!wrap || !wrap.classList.contains("has-suggestions")) return;
    if (wrap.contains(e.target)) {
      clearTimeout(closeTimer);
      wrap.classList.remove("closing-suggestions");
      return;
    }
    collapseSuggestionsNow();
  }, true);

  if (form) {
    form.addEventListener("pointerdown", () => {
      clearTimeout(closeTimer);
      wrap?.classList.remove("closing-suggestions");
    }, true);
  }
})();

;(() => {
  if (window.__killFocusFlash) return;
  window.__killFocusFlash = true;
  const s = document.createElement("style");
  s.textContent =
    "#queryInput,#queryInput:focus,#queryInput:focus-visible,.search-box,.search-box:focus,.search-box:focus-visible{outline:none!important;outline-offset:0!important}" +
    ".search-wrap.closing-suggestions .search-box,.search-wrap.closing-suggestions .search-box:focus-within{border:1px solid #5c616b!important;border-radius:28px!important;background:rgba(48,50,56,.92)!important;box-shadow:0 4px 18px rgba(0,0,0,.24)!important;transition:none!important}" +
    ".search-wrap.closing-suggestions .suggestions{border:1px solid #5c616b!important;border-top:none!important;box-shadow:none!important}";
  document.head.appendChild(s);

  document.addEventListener("pointerdown", (e) => {
    const wrap = document.getElementById("searchWrap");
    const inp = document.getElementById("queryInput");
    if (wrap && inp && !wrap.contains(e.target) && document.activeElement === inp) {
      inp.blur();
    }
  }, true);
})();

;(() => {
  if (window.__fixSugLayer) return;
  window.__fixSugLayer = true;
  const s = document.createElement("style");
  s.textContent =
    ".search-wrap,.search-wrap.has-suggestions,.search-wrap.closing-suggestions{position:relative!important;z-index:30!important}" +
    ".grid{position:relative!important;z-index:1!important}" +
    "@keyframes sugClipOut{from{opacity:1;clip-path:inset(0 0 0 0 round 0 0 28px 28px)}to{opacity:0;clip-path:inset(0 0 100% 0 round 0 0 28px 28px)}}" +
    ".search-wrap.closing-suggestions .suggestions{display:block!important;z-index:31!important;background:#353840!important;border:1px solid #6b707c!important;border-top:none!important;border-radius:0 0 28px 28px!important;animation:sugClipOut .11s cubic-bezier(.4,0,.2,1) forwards!important}" +
    ".search-wrap.closing-suggestions .search-box,.search-wrap.closing-suggestions .search-box:focus-within{border-radius:28px 28px 0 0!important;border:1px solid #6b707c!important;border-bottom-color:rgba(255,255,255,.08)!important;box-shadow:none!important}";
  document.head.appendChild(s);
})();

;(() => {
  if (window.__finalSugFix) return;
  window.__finalSugFix = true;
  const s = document.createElement("style");
  s.textContent =
    ".search-wrap{animation:none!important;transform:none!important;position:relative!important;z-index:50!important}" +
    ".grid{animation:none!important;transform:none!important;position:relative!important;z-index:1!important}" +
    "@keyframes sugShut{from{clip-path:inset(0 0 0 0 round 0 0 28px 28px)}to{clip-path:inset(0 0 100% 0 round 0 0 28px 28px)}}" +
    ".search-wrap.has-suggestions .suggestions,.search-wrap.closing-suggestions .suggestions{opacity:1!important;background:#353840!important;z-index:51!important}" +
    ".search-wrap.closing-suggestions .suggestions{display:block!important;animation:sugShut .1s cubic-bezier(.4,0,.2,1) forwards!important}";
  document.head.appendChild(s);
})();

;(() => {
  if (window.__winterModeLoaded) return;
  window.__winterModeLoaded = true;

  const WINTER_KEY = "google_nt_winter_v1";
  const SVG_NS = "http://www." + "w3" + ".org/2000/svg";

  const css = document.createElement("style");
  css.textContent =
    "#ntSnowCanvas{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:1;opacity:0;transition:opacity .5s ease}" +
    "body.nt-winter #ntSnowCanvas{opacity:1}" +
    ".logo{position:relative;display:inline-block}" +
    ".nt-cap{position:absolute;top:0px;left:-17px;width:86px;height:68px;pointer-events:none;opacity:0;filter:drop-shadow(0 3px 4px rgba(0,0,0,.58));transform:rotate(-23deg) translateY(-6px) scale(.85);transition:opacity .32s ease,transform .36s cubic-bezier(.2,.8,.2,1)}" +
    "body.nt-winter .nt-cap{opacity:1;transform:rotate(-23deg) translateY(0) scale(1)}" +
    "body.nt-winter .search-box{position:relative}" +
    "" +
    "#winterToggleBtn.active{color:#cfe2ff;background:rgba(138,180,248,.12)}" +
    "#winterToggleBtn .nt-dot{margin-left:auto;width:28px;height:16px;border-radius:999px;background:#3b3e46;position:relative;transition:background .18s ease}" +
    "#winterToggleBtn .nt-dot::after{content:'';position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#9aa0a6;transition:transform .18s ease,background .18s ease}" +
    "#winterToggleBtn.active .nt-dot{background:rgba(138,180,248,.45)}" +
    "#winterToggleBtn.active .nt-dot::after{transform:translateX(12px);background:#e8f0fe}";
  document.head.appendChild(css);

  const logo = document.querySelector(".logo");
  if (logo && !logo.querySelector(".nt-cap")) {
    const cap = document.createElementNS(SVG_NS, "svg");
    cap.setAttribute("class", "nt-cap");
    cap.setAttribute("viewBox", "0 0 64 52");
    cap.innerHTML =
      '<path d="M10 38 C14 14, 34 6, 52 16 C44 20, 42 28, 46 38 Z" fill="#d94b43"/>' +
      '<circle cx="54" cy="17" r="6" fill="#ffffff" stroke="#b8c0cc" stroke-width="1.3"/>' +
      '<path d="M5 42 Q27 33 49 38" fill="none" stroke="#202126" stroke-width="11.5" stroke-linecap="round"/><path d="M5 40 Q27 31 49 36" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/><path d="M5 40 Q27 31 49 36" fill="none" stroke="#b8c0cc" stroke-width="9" stroke-linecap="round" opacity=".18"/>';
    logo.appendChild(cap);
  }

  const canvas = document.createElement("canvas");
  canvas.id = "ntSnowCanvas";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let flakes = [];
  let rafId = 0;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function makeFlakes() {
    const count = 42;
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.1 + Math.random() * 2.1,
      vy: 0.35 + Math.random() * 0.65,
      drift: Math.random() * Math.PI * 2,
      a: 0.22 + Math.random() * 0.42
    }));
  }

  function tick() {
    if (!document.body.classList.contains("nt-winter")) {
      rafId = 0;
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const f of flakes) {
      f.drift += 0.012;
      f.y += f.vy;
      f.x += Math.sin(f.drift) * 0.28;
      if (f.y > canvas.height + 6) {
        f.y = -6;
        f.x = Math.random() * canvas.width;
      }
      if (f.x > canvas.width + 6) f.x = -6;
      if (f.x < -6) f.x = canvas.width + 6;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(232,240,254," + f.a + ")";
      ctx.fill();
    }
    rafId = requestAnimationFrame(tick);
  }

  function applyWinter(on) {
    document.body.classList.toggle("nt-winter", on);
    const btn = document.getElementById("winterToggleBtn");
    if (btn) btn.classList.toggle("active", on);
    localStorage.setItem(WINTER_KEY, on ? "1" : "0");
    if (on) {
      resize();
      if (!flakes.length) makeFlakes();
      if (!rafId) rafId = requestAnimationFrame(tick);
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  window.addEventListener("resize", () => {
    if (document.body.classList.contains("nt-winter")) resize();
  });

  const settingsLink = document.getElementById("drawerSettings");
  if (settingsLink && settingsLink.parentNode && !document.getElementById("winterToggleBtn")) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "winterToggleBtn";
    btn.className = "drawer-action";
    btn.innerHTML =
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">' +
      '<path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/>' +
      '</svg>' +
      '<span>Зимний режим</span>' +
      '<span class="nt-dot"></span>';
    btn.addEventListener("click", () => {
      applyWinter(!document.body.classList.contains("nt-winter"));
    });
    settingsLink.parentNode.insertBefore(btn, settingsLink);
  }

  applyWinter(localStorage.getItem(WINTER_KEY) === "1");
})();

;(() => {
  if (window.__snowDriftEl) return;
  window.__snowDriftEl = true;
  const ns = "http://www." + "w3" + ".org/2000/svg";
  const box = document.querySelector(".search-box");
  if (!box) return;
  const st = document.createElement("style");
  st.textContent =
    ".nt-snowdrift{position:absolute;top:-8px;left:20px;right:20px;width:calc(100% - 40px);height:15px;pointer-events:none;opacity:0;transition:opacity .35s ease;filter:drop-shadow(0 2px 3px rgba(10,14,24,.38))}" +
    "body.nt-winter .nt-snowdrift{opacity:1}";
  document.head.appendChild(st);

  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "nt-snowdrift");
  svg.setAttribute("viewBox", "0 0 600 22");
  svg.setAttribute("preserveAspectRatio", "none");
  svg.innerHTML =
    '<path d="M0 13 C18 6,36 4,58 9 C78 13,92 3,124 6 C152 8,166 12,196 7 C226 2,250 11,284 8 C318 4,342 2,374 9 C398 14,418 5,452 7 C486 9,508 3,540 8 C564 11,582 6,600 13 L600 16 C586 15,576 19,564 15 C542 13,522 17,494 14 C462 12,444 20,428 15 C404 13,372 16,340 14 C308 13,286 18,266 15 C234 13,198 16,166 14 C134 12,114 21,98 15 C70 13,38 17,0 16 Z" fill="#eef3fc" fill-opacity="0.92"/>';
  box.appendChild(svg);
})();

;(() => {
  if (window.__winterSubtleExtras) return;
  window.__winterSubtleExtras = true;

  const css = document.createElement("style");
  css.textContent =
    "body::after{content:'';position:fixed;inset:0;pointer-events:none;z-index:1;opacity:0;transition:opacity .55s ease;background:" +
      "radial-gradient(ellipse 360px 180px at 0% 0%,rgba(210,228,255,.085) 0%,transparent 72%)," +
      "radial-gradient(ellipse 360px 180px at 100% 0%,rgba(210,228,255,.075) 0%,transparent 72%)}" +
    "body.nt-winter::after{opacity:1}" +
    "body.nt-winter #grid .tile:nth-child(1) .icon,body.nt-winter #grid .tile:nth-child(4) .icon{position:relative}" +
    "body.nt-winter #grid .tile:nth-child(1) .icon::before,body.nt-winter #grid .tile:nth-child(4) .icon::before{" +
      "content:'';position:absolute;top:-3px;left:9px;right:9px;height:6px;border-radius:999px 999px 6px 6px;" +
      "background:linear-gradient(180deg,#f5f8ff 0%,#dce6f7 100%);" +
      "box-shadow:0 2px 3px rgba(0,0,0,.38);pointer-events:none}" +
    "#ntCrystalCanvas{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:1;opacity:0;transition:opacity .5s ease}" +
    "body.nt-winter #ntCrystalCanvas{opacity:1}";
  document.head.appendChild(css);

  const cv = document.createElement("canvas");
  cv.id = "ntCrystalCanvas";
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d");

  let stars = [];
  let raf = 0;

  function resize() {
    cv.width = window.innerWidth;
    cv.height = window.innerHeight;
  }

  function initStars() {
    stars = Array.from({ length: 8 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 4.5 + Math.random() * 3.5,
      vy: 0.22 + Math.random() * 0.25,
      rot: Math.random() * Math.PI,
      vr: (Math.random() < 0.5 ? -1 : 1) * (0.004 + Math.random() * 0.005),
      drift: Math.random() * Math.PI * 2,
      a: 0.14 + Math.random() * 0.16
    }));
  }

  function drawStar(s) {
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.rot);
    ctx.strokeStyle = "rgba(226,238,255," + s.a + ")";
    ctx.lineWidth = 1;
    ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-s.r, 0);
      ctx.lineTo(s.r, 0);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
    ctx.restore();
  }

  function loop() {
    if (!document.body.classList.contains("nt-winter")) {
      raf = 0;
      return;
    }
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const s of stars) {
      s.drift += 0.009;
      s.y += s.vy;
      s.x += Math.sin(s.drift) * 0.22;
      s.rot += s.vr;
      if (s.y > cv.height + 12) {
        s.y = -12;
        s.x = Math.random() * cv.width;
      }
      drawStar(s);
    }
    raf = requestAnimationFrame(loop);
  }

  function sync() {
    const on = document.body.classList.contains("nt-winter");
    if (on) {
      resize();
      if (!stars.length) initStars();
      if (!raf) raf = requestAnimationFrame(loop);
    } else if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
      ctx.clearRect(0, 0, cv.width, cv.height);
    }
  }

  new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  window.addEventListener("resize", () => {
    if (document.body.classList.contains("nt-winter")) resize();
  });
  sync();
})();

;(() => {
  if (window.__randomTileSnow) return;
  window.__randomTileSnow = true;

  const css = document.createElement("style");
  css.textContent =
    "body.nt-winter #grid .tile:nth-child(1) .icon::before," +
    "body.nt-winter #grid .tile:nth-child(4) .icon::before{content:none!important;display:none!important}" +
    "body.nt-winter #grid .tile.nt-snowy .icon{position:relative!important;overflow:visible!important}" +
    "body.nt-winter #grid .tile.nt-snowy .icon::after{" +
      "content:'';position:absolute;top:-4px;left:6px;right:6px;height:10px;z-index:3;pointer-events:none;" +
      "border-radius:12px 14px 6px 8px;" +
      "background:radial-gradient(circle at 26% 72%,#f7faff 0 58%,transparent 60%)," +
        "radial-gradient(circle at 58% 66%,#eef4ff 0 62%,transparent 64%)," +
        "radial-gradient(circle at 82% 76%,#e2ebfa 0 50%,transparent 52%);" +
      "filter:drop-shadow(0 2px 2px rgba(0,0,0,.42))}";
  document.head.appendChild(css);

  const gridEl = document.getElementById("grid");
  if (!gridEl) return;

  let picks = null;

  function buildPicks(total) {
    const set = new Set();
    let idx = Math.floor(Math.random() * 2);
    while (idx < total) {
      set.add(idx);
      idx += 2 + Math.floor(Math.random() * 3);
    }
    return set;
  }

  function applySnowTiles() {
    const tiles = Array.from(gridEl.querySelectorAll("a.tile"));
    if (!tiles.length) return;
    if (!picks || picks.size === 0) picks = buildPicks(tiles.length);
    tiles.forEach((tile, i) => {
      tile.classList.toggle("nt-snowy", picks.has(i));
    });
  }

  applySnowTiles();
  new MutationObserver(applySnowTiles).observe(gridEl, { childList: true });
})();

;(() => {
  if (window.__moveAddShortcut) return;
  window.__moveAddShortcut = true;

  const css = document.createElement("style");
  css.textContent = "#grid > button.tile{display:none!important}";
  document.head.appendChild(css);

  const anchor = document.getElementById("winterToggleBtn") || document.getElementById("drawerSettings");
  if (!anchor || !anchor.parentNode || document.getElementById("drawerAddShortcutBtn")) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "drawerAddShortcutBtn";
  btn.className = "drawer-action";
  btn.innerHTML =
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">' +
    '<path d="M12 5v14M5 12h14"/>' +
    '</svg>' +
    '<span>Добавить ярлык</span>';

  btn.addEventListener("click", () => {
    document.getElementById("drawerCloseBtn")?.click();
    const hiddenAdd = document.querySelector("#grid > button.tile");
    if (hiddenAdd) hiddenAdd.click();
  });

  anchor.parentNode.insertBefore(btn, anchor);
})();

;(() => {
  if (window.__drawerIconsAndToggle) return;
  window.__drawerIconsAndToggle = true;

  const settingsLink = document.getElementById("drawerSettings");
  if (settingsLink) {
    const oldSvg = settingsLink.querySelector("svg");
    if (oldSvg) {
      oldSvg.outerHTML =
        '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="12" cy="12" r="3"/>' +
        '<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>' +
        '</svg>';
    }
  }

  const st = document.createElement("style");
  st.textContent =
    "#winterToggleBtn .nt-dot{width:42px!important;height:22px!important;border-radius:999px!important;background:#32353e!important;border:1px solid #5c616b!important;box-sizing:border-box!important;flex-shrink:0!important;transition:background .2s ease,border-color .2s ease,box-shadow .2s ease!important}" +
    "#winterToggleBtn .nt-dot::after{top:2px!important;left:2px!important;width:16px!important;height:16px!important;border-radius:50%!important;background:#9aa0a6!important;box-shadow:0 1px 3px rgba(0,0,0,.45)!important;transition:transform .22s cubic-bezier(.2,.8,.2,1),background .2s ease!important}" +
    "#winterToggleBtn:hover .nt-dot{border-color:#787f8c!important}" +
    "#winterToggleBtn.active .nt-dot{background:#8ab4f8!important;border-color:#8ab4f8!important;box-shadow:0 0 0 3px rgba(138,180,248,.16)!important}" +
    "#winterToggleBtn.active .nt-dot::after{transform:translateX(20px)!important;background:#1b1f27!important}";
  document.head.appendChild(st);
})();

;(() => {
  if (window.__biggerShortcutIcons) return;
  window.__biggerShortcutIcons = true;
  const st = document.createElement("style");
  st.textContent =
    "#grid .tile .icon{width:54px!important;height:54px!important;border-radius:50%!important}" +
    "#grid .tile .icon img{width:32px!important;height:32px!important;object-fit:contain!important}";
  document.head.appendChild(st);
})();

;(() => {
  if (window.__brandDeviceBoost) return;
  window.__brandDeviceBoost = true;

  const inp = document.getElementById("queryInput");
  const ul = document.getElementById("suggestionsList");
  const wrap = document.getElementById("searchWrap");
  if (!inp || !ul || !wrap) return;

  const gBase = "https://www." + "google" + ".com";
  const sugBase = "https://" + "suggestqueries" + "." + "google" + ".com/complete/search";
  const wikiRu = "https://wikipedia.org";
  const wikiEn = "https://wikipedia.org";
  const cache = new Map();
  let timer = null;
  let ctrl = null;

  async function safeJson(url, signal) {
    try {
      const r = await fetch(url, { signal });
      if (!r.ok) return null;
      return await r.json();
    } catch {
      return null;
    }
  }

  async function queryAllSources(q, signal) {
    const ck = q.toLowerCase();
    if (cache.has(ck)) return cache.get(ck);

    const enc = encodeURIComponent(q);
    const hasLatin = /[a-z0-9]/i.test(q);
    const tasks = [
      safeJson(sugBase + "?client=chrome&hl=ru&ie=utf-8&oe=utf-8&q=" + enc, signal),
      safeJson(sugBase + "?client=firefox&hl=" + (hasLatin ? "en" : "ru") + "&ie=utf-8&oe=utf-8&q=" + enc, signal),
      safeJson((hasLatin ? wikiEn : wikiRu) + enc, signal)
    ];

    const results = await Promise.all(tasks);
    if (signal.aborted) return [];

    const seen = new Set();
    const out = [];
    for (const data of results) {
      const arr = Array.isArray(data && data[1]) ? data[1] : [];
      for (const raw of arr) {
        const s = String(raw || "").trim();
        const k = s.toLowerCase();
        if (s && s.length <= 72 && !seen.has(k)) {
          seen.add(k);
          out.push(s);
        }
      }
    }
    const finalList = out.slice(0, 8);
    if (finalList.length) cache.set(ck, finalList);
    return finalList;
  }

  function appendUnique(items) {
    const seen = new Set(
      Array.from(ul.querySelectorAll("li span")).map((el) => el.textContent.trim().toLowerCase())
    );
    for (const text of items) {
      if (ul.children.length >= 8) break;
      const k = text.toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);

      const li = document.createElement("li");
      const sp = document.createElement("span");
      sp.textContent = text;
      li.appendChild(sp);
      li.addEventListener("mousedown", (e) => {
        e.preventDefault();
        inp.value = text;
        location.href = gBase + "/search?q=" + encodeURIComponent(text);
      });
      ul.appendChild(li);
    }
    if (ul.children.length) wrap.classList.add("has-suggestions");
  }

  inp.addEventListener("input", () => {
    clearTimeout(timer);
    ctrl?.abort();
    const q = inp.value.trim();
    if (q.length < 2) return;
    timer = setTimeout(async () => {
      ctrl = new AbortController();
      const extra = await queryAllSources(q, ctrl.signal);
      if (inp.value.trim() === q && extra.length) {
        appendUnique(extra);
      }
    }, 90);
  });
})();

;(() => {
  if (window.__drawerOutsideClose) return;
  window.__drawerOutsideClose = true;

  document.addEventListener("pointerdown", (e) => {
    const drawer = document.querySelector(".ai-drawer");
    if (!drawer || !drawer.classList.contains("open")) return;

    const target = e.target;
    if (!target) return;
    if (drawer.contains(target)) return;
    if (target.closest("#railGoogle")) return;
    if (target.closest("#searchWrap")) return;

    const closeBtn = document.getElementById("drawerCloseBtn");
    if (closeBtn) {
      closeBtn.click();
    } else {
      drawer.classList.remove("open");
      document.body.classList.remove("drawer-open");
    }
  }, true);
})();

;(() => {
  if (window.__hideRedundantSearchBtns) return;
  window.__hideRedundantSearchBtns = true;
  const st = document.createElement("style");
  st.textContent = "#kbdBtn,#lensBtn{display:none!important}";
  document.head.appendChild(st);
})();

;(() => {
  if (window.__uiNoSelect) return;
  window.__uiNoSelect = true;
  const st = document.createElement("style");
  st.textContent =
    "body,.logo,.left-rail,.topbar,.apps-menu,.ai-drawer,.ai-drawer *,.search-box button,.ai-btn,.tool-btn,.grid,.grid *,.modal h3,.modal label,.btn,.sc-presets,.sc-presets *{" +
      "-webkit-user-select:none!important;user-select:none!important}" +
    "input,textarea,[contenteditable='true']{" +
      "-webkit-user-select:text!important;user-select:text!important}";
  document.head.appendChild(st);
})();

;(() => {
  if (window.__pasteImageFix) return;
  window.__pasteImageFix = true;

  const css = document.createElement("style");
  css.textContent =
    "@keyframes ntThumbIn{from{opacity:0;transform:scale(.84) translateY(4px)}to{opacity:1;transform:scale(1) translateY(0)}}" +
    ".search-box.nt-has-media{height:auto!important;min-height:56px!important;flex-wrap:wrap!important;align-items:center!important;padding-top:8px!important;padding-bottom:10px!important}" +
    ".search-box.nt-has-media input[type='search']{height:40px!important;line-height:40px!important}" +
    ".nt-media-tray{display:flex;flex-wrap:wrap;gap:10px;flex:0 0 100%;width:100%;padding:8px 6px 2px 34px;box-sizing:border-box}" +
    ".nt-media-tray:empty{display:none!important}" +
    ".nt-img-card{position:relative;width:72px;height:56px;border-radius:12px;background:#23252c;border:1px solid rgba(255,255,255,.16);box-shadow:0 4px 12px rgba(0,0,0,.42);flex-shrink:0;animation:ntThumbIn .16s cubic-bezier(.2,.8,.2,1) both}" +
    ".nt-img-card img{display:block;width:100%;height:100%;object-fit:cover;border-radius:11px}" +
    ".nt-img-card button{position:absolute;top:-6px;right:-6px;width:20px;height:20px;padding:0;border-radius:50%;border:1px solid #5c616b;background:#272930;color:#e8eaed;font-size:13px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.5);transition:background .14s,transform .14s,color .14s}" +
    ".nt-img-card button:hover{background:#3b3e46;color:#fff;transform:scale(1.1)}" +
    ".search-wrap.has-suggestions .search-box.nt-has-media + .suggestions,.search-wrap.closing-suggestions .search-box.nt-has-media + .suggestions{top:calc(100% - 1px)!important}";
  document.head.appendChild(css);

  const inp = document.getElementById("queryInput");
  const searchForm = document.getElementById("searchForm");
  const fileInput = document.getElementById("lensFile");
  const uploadForm = document.getElementById("lensUploadForm");
  if (!inp || !searchForm || !fileInput || !uploadForm) return;

  const tray = document.createElement("div");
  tray.className = "nt-media-tray";
  searchForm.appendChild(tray);

  const staged = [];

  function syncTrayState() {
    searchForm.classList.toggle("nt-has-media", staged.length > 0);
  }

  function removeAt(entry) {
    const idx = staged.indexOf(entry);
    if (idx >= 0) staged.splice(idx, 1);
    entry.el.remove();
    syncTrayState();
    inp.focus();
  }

  function addImageFile(rawFile) {
    const ext = ((rawFile.type || "").split("/")[1] || "png").replace(/[^a-z0-9]/gi, "");
    const file = rawFile.name
      ? rawFile
      : new File([rawFile], "paste-" + (staged.length + 1) + "." + ext, { type: rawFile.type || "image/png" });

    const card = document.createElement("div");
    card.className = "nt-img-card";
    const img = document.createElement("img");
    img.alt = "";
    const rm = document.createElement("button");
    rm.type = "button";
    rm.textContent = "×";
    rm.title = "Убрать фото";

    const entry = { file, el: card };
    rm.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      removeAt(entry);
    });

    card.appendChild(img);
    card.appendChild(rm);
    tray.appendChild(card);
    staged.push(entry);
    syncTrayState();

    const reader = new FileReader();
    reader.onload = () => {
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
    inp.focus();
  }

  function loadBitmap(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = String(reader.result || "");
      };
      reader.readAsDataURL(file);
    });
  }

  async function mergeImages(files) {
    const imgs = await Promise.all(files.map(loadBitmap));
    const gap = 12;
    const cols = imgs.length >= 4 ? 2 : imgs.length;
    const rows = Math.ceil(imgs.length / cols);
    const cellW = 720;
    const cellH = 540;
    const cv = document.createElement("canvas");
    cv.width = cols * cellW + gap * (cols - 1);
    cv.height = rows * cellH + gap * (rows - 1);
    const ctx = cv.getContext("2d");
    ctx.fillStyle = "#202126";
    ctx.fillRect(0, 0, cv.width, cv.height);
    imgs.forEach((im, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x0 = col * (cellW + gap);
      const y0 = row * (cellH + gap);
      const iw = im.naturalWidth || cellW;
      const ih = im.naturalHeight || cellH;
      const scale = Math.min(cellW / iw, cellH / ih);
      const dw = Math.round(iw * scale);
      const dh = Math.round(ih * scale);
      const dx = x0 + Math.round((cellW - dw) / 2);
      const dy = y0 + Math.round((cellH - dh) / 2);
      ctx.drawImage(im, dx, dy, dw, dh);
    });
    const blob = await new Promise((resolve) => cv.toBlob(resolve, "image/png"));
    return new File([blob], "collage.png", { type: "image/png" });
  }

  async function submitStaged() {
    if (!staged.length) return false;
    let fileToSend = staged[0].file;
    if (staged.length > 1) {
      try {
        fileToSend = await mergeImages(staged.map((item) => item.file));
      } catch {}
    }
    const dt = new DataTransfer();
    dt.items.add(fileToSend);
    fileInput.files = dt.files;

    uploadForm.querySelector('input[name="q"]')?.remove();
    const text = inp.value.trim();
    if (text) {
      const qHidden = document.createElement("input");
      qHidden.type = "hidden";
      qHidden.name = "q";
      qHidden.value = text;
      uploadForm.appendChild(qHidden);
    }
    uploadForm.submit();
    return true;
  }

  document.addEventListener("paste", (e) => {
    const modal = document.getElementById("modalBg");
    if (modal && modal.classList.contains("open")) return;
    const cd = e.clipboardData;
    if (!cd) return;

    const found = [];
    if (cd.items) {
      for (const item of cd.items) {
        if (item.kind === "file" && item.type && item.type.startsWith("image/")) {
          const f = item.getAsFile();
          if (f) found.push(f);
        }
      }
    }
    if (!found.length && cd.files && cd.files.length > 0) {
      for (const f of cd.files) {
        if (f.type && f.type.startsWith("image/")) found.push(f);
      }
    }
    if (!found.length) return;

    e.preventDefault();
    e.stopImmediatePropagation();
    found.forEach(addImageFile);
  }, true);

  inp.addEventListener("keydown", (e) => {
    if (e.key === "Backspace" && !inp.value && staged.length) {
      removeAt(staged[staged.length - 1]);
    } else if (e.key === "Enter" && staged.length) {
      e.preventDefault();
      e.stopImmediatePropagation();
      submitStaged();
    }
  }, true);

  searchForm.addEventListener("submit", (e) => {
    if (staged.length) {
      e.preventDefault();
      e.stopImmediatePropagation();
      submitStaged();
    }
  }, true);
})();

;(() => {
  if (window.__subtleVisualPolish) return;
  window.__subtleVisualPolish = true;
  const st = document.createElement("style");
  st.textContent =
    "html,body{background-color:#191b22!important;background-image:" +
      "radial-gradient(ellipse 920px 520px at 50% 42%,rgba(110,138,195,.055) 0%,transparent 72%)," +
      "radial-gradient(rgba(255,255,255,.018) 1px,transparent 1px)!important;" +
      "background-size:100% 100%,28px 28px!important}" +
    ".logo{filter:drop-shadow(0 10px 26px rgba(0,0,0,.55)) drop-shadow(0 0 28px rgba(138,180,248,.16))!important}" +
    ".search-box{background:rgba(44,47,58,.86)!important;border:1px solid rgba(255,255,255,.16)!important;backdrop-filter:blur(14px)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 14px 36px rgba(0,0,0,.46)!important}" +
    ".search-box:hover{background:rgba(52,56,69,.94)!important;border-color:rgba(138,180,248,.42)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 16px 40px rgba(0,0,0,.54)!important}" +
    ".search-box:focus-within{background:rgba(52,56,69,.98)!important;border-color:rgba(138,180,248,.82)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 18px 44px rgba(0,0,0,.58),0 0 0 4px rgba(138,180,248,.16)!important}" +
    "#grid .tile{border-radius:16px!important;transition:background .18s ease,transform .18s cubic-bezier(.2,.7,.2,1)!important}" +
    "#grid .tile:hover{background:rgba(138,180,248,.09)!important}" +
    "#grid .tile .icon{background:linear-gradient(180deg,#3b3f4d 0%,#262933 100%)!important;border:1px solid rgba(255,255,255,.11)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 8px 18px rgba(0,0,0,.42)!important}" +
    "#grid .tile:hover .icon{background:linear-gradient(180deg,#474d5e 0%,#2f3340 100%)!important;border-color:rgba(138,180,248,.5)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 10px 24px rgba(0,0,0,.5),0 0 18px rgba(138,180,248,.16)!important}" +
    ".ai-drawer{background:rgba(30,32,40,.92)!important;backdrop-filter:blur(18px)!important;border-right:1px solid rgba(255,255,255,.09)!important;box-shadow:14px 0 40px rgba(0,0,0,.48)!important}" +
    ".apps-menu{background:rgba(33,36,45,.94)!important;backdrop-filter:blur(18px)!important;border:1px solid rgba(255,255,255,.12)!important;box-shadow:0 18px 44px rgba(0,0,0,.58)!important}" +
    ".topbar a{padding:6px 11px;border-radius:999px;transition:background .15s ease,color .15s ease!important}" +
    ".topbar a:hover{background:rgba(255,255,255,.09)!important}";
  document.head.appendChild(st);
})();

;(() => {
  if (window.__lightThemeLoaded) return;
  window.__lightThemeLoaded = true;

  const LIGHT_KEY = "google_nt_light_v1";

  const st = document.createElement("style");
  st.textContent =
    "html:has(body.nt-light),body.nt-light{color-scheme:light!important;background-color:#eef1f6!important;background-image:radial-gradient(ellipse 880px 500px at 50% 42%,rgba(120,156,220,.14) 0%,transparent 72%)!important;background-size:100% 100%!important;color:#1f232b!important}" +
    "body.nt-light::before{background:radial-gradient(circle,rgba(96,142,224,.09) 0%,transparent 72%)!important}" +
    "body.nt-light .logo{color:#20242c!important;text-shadow:0 8px 22px rgba(24,32,48,.12)!important;filter:drop-shadow(0 6px 16px rgba(24,32,48,.1))!important}" +
    "body.nt-light .topbar a,body.nt-light .rail-btn,body.nt-light .apps-btn,body.nt-light .tool-btn{color:#3c424f!important}" +
    "body.nt-light .topbar a:hover,body.nt-light .rail-btn:hover,body.nt-light .apps-btn:hover,body.nt-light .tool-btn:hover{color:#11151d!important;background:rgba(24,32,48,.06)!important}" +
    "body.nt-light .search-box{background:rgba(255,255,255,.92)!important;border:1px solid rgba(31,35,43,.14)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 12px 30px rgba(24,32,48,.1)!important}" +
    "body.nt-light .search-box:hover{background:#ffffff!important;border-color:rgba(66,133,244,.42)!important;box-shadow:0 14px 34px rgba(24,32,48,.14)!important}" +
    "body.nt-light .search-box:focus-within{background:#ffffff!important;border-color:rgba(66,133,244,.75)!important;box-shadow:0 14px 34px rgba(24,32,48,.16),0 0 0 4px rgba(66,133,244,.14)!important}" +
    "body.nt-light #queryInput{color:#1f232b!important}" +
    "body.nt-light #queryInput::placeholder{color:#6b7280!important}" +
    "body.nt-light .search-wrap.has-suggestions .search-box,body.nt-light .search-wrap.closing-suggestions .search-box{border-color:rgba(31,35,43,.18)!important;border-bottom-color:rgba(31,35,43,.08)!important;box-shadow:none!important}" +
    "body.nt-light .search-wrap.has-suggestions .suggestions,body.nt-light .search-wrap.closing-suggestions .suggestions{background:#ffffff!important;border-color:rgba(31,35,43,.18)!important;box-shadow:0 16px 32px rgba(24,32,48,.14)!important}" +
    "body.nt-light .suggestions li{color:#1f232b!important}" +
    "body.nt-light .suggestions li.is-history{color:#6d4aff!important}" +
    "body.nt-light .suggestions li:hover,body.nt-light .suggestions li.active{background:#f0f3f9!important}" +
    "body.nt-light .ai-btn{color:#1f232b!important;background:linear-gradient(#f5f7fb,#f5f7fb) padding-box,linear-gradient(120deg,#b8c4da,#4285f4,#a142f4,#b8c4da) border-box!important}" +
    "body.nt-light .ai-btn:hover{color:#11151d!important;box-shadow:0 4px 14px rgba(66,133,244,.2)!important}" +
    "body.nt-light #grid .tile:hover{background:rgba(66,133,244,.08)!important}" +
    "body.nt-light #grid .tile .icon{background:linear-gradient(180deg,#ffffff 0%,#e7ecf4 100%)!important;border:1px solid rgba(31,35,43,.1)!important;box-shadow:inset 0 1px 0 #fff,0 6px 14px rgba(24,32,48,.1)!important;color:#1f232b!important}" +
    "body.nt-light #grid .tile:hover .icon{background:linear-gradient(180deg,#ffffff 0%,#dde5f2 100%)!important;border-color:rgba(66,133,244,.48)!important;box-shadow:0 8px 20px rgba(24,32,48,.14)!important}" +
    "body.nt-light #grid .tile .label,body.nt-light #grid .tile:hover .label{color:#262b36!important}" +
    "body.nt-light .edit-btn{color:#4b5563!important}" +
    "body.nt-light .ai-drawer{background:rgba(246,248,252,.94)!important;border-right:1px solid rgba(31,35,43,.1)!important;box-shadow:14px 0 36px rgba(24,32,48,.14)!important}" +
    "body.nt-light .drawer-brand,body.nt-light .drawer-action,body.nt-light .recent-item{color:#1f232b!important}" +
    "body.nt-light .drawer-action:hover,body.nt-light .recent-row:hover{background:rgba(31,35,43,.06)!important}" +
    "body.nt-light .recent-row:hover .recent-item{color:#11151d!important}" +
    "body.nt-light .drawer-section,body.nt-light .recent-del,body.nt-light .recent-empty{color:#667085!important}" +
    "body.nt-light .drawer-footer{border-top-color:rgba(31,35,43,.09)!important}" +
    "body.nt-light .drawer-io-btn{background:#e9edf5!important;border-color:rgba(31,35,43,.1)!important;color:#3c424f!important}" +
    "body.nt-light .drawer-io-btn:hover{background:#dde4f0!important;color:#11151d!important}" +
    "body.nt-light .drawer-filter,body.nt-light .modal input[type='text'],body.nt-light .modal input[type='file']{background:#f3f5fa!important;border-color:rgba(31,35,43,.16)!important;color:#1f232b!important}" +
    "body.nt-light .apps-menu,body.nt-light .modal{background:rgba(250,251,254,.96)!important;border:1px solid rgba(31,35,43,.12)!important;box-shadow:0 18px 42px rgba(24,32,48,.16)!important;color:#1f232b!important}" +
    "body.nt-light .apps-menu a{color:#1f232b!important}" +
    "body.nt-light .apps-menu a:hover{background:#eaeff7!important}" +
    "body.nt-light .btn{border-color:rgba(31,35,43,.16)!important;color:#1a73e8!important}" +
    "body.nt-light .btn.primary{background:#1a73e8!important;border-color:#1a73e8!important;color:#fff!important}" +
    "body.nt-light .nt-img-card{background:#eef1f6!important;border-color:rgba(31,35,43,.16)!important;box-shadow:0 4px 12px rgba(24,32,48,.14)!important}" +
    "body.nt-light .nt-img-card button{background:#fff!important;border-color:rgba(31,35,43,.2)!important;color:#1f232b!important}" +
    "body.nt-light.nt-winter #ntSnowCanvas,body.nt-light.nt-winter #ntCrystalCanvas{filter:invert(.55) hue-rotate(180deg)!important}" +
    "#lightToggleBtn.active{color:#1a56db!important;background:rgba(66,133,244,.12)!important}" +
    "#lightToggleBtn .nt-dot{margin-left:auto;width:42px;height:22px;border-radius:999px;background:#32353e;border:1px solid #5c616b;box-sizing:border-box;position:relative;flex-shrink:0;transition:background .2s ease,border-color .2s ease,box-shadow .2s ease}" +
    "#lightToggleBtn .nt-dot::after{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#9aa0a6;box-shadow:0 1px 3px rgba(0,0,0,.35);transition:transform .22s cubic-bezier(.2,.8,.2,1),background .2s ease}" +
    "#lightToggleBtn:hover .nt-dot{border-color:#787f8c}" +
    "#lightToggleBtn.active .nt-dot{background:#4285f4;border-color:#4285f4;box-shadow:0 0 0 3px rgba(66,133,244,.18)}" +
    "#lightToggleBtn.active .nt-dot::after{transform:translateX(20px);background:#ffffff}";
  document.head.appendChild(st);

  function applyLight(on) {
    document.body.classList.toggle("nt-light", on);
    const btn = document.getElementById("lightToggleBtn");
    if (btn) btn.classList.toggle("active", on);
    localStorage.setItem(LIGHT_KEY, on ? "1" : "0");
  }

  const anchor = document.getElementById("winterToggleBtn") || document.getElementById("drawerSettings");
  if (anchor && anchor.parentNode && !document.getElementById("lightToggleBtn")) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "lightToggleBtn";
    btn.className = "drawer-action";
    btn.innerHTML =
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">' +
      '<circle cx="12" cy="12" r="4"/>' +
      '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>' +
      '</svg>' +
      '<span>Светлая тема</span>' +
      '<span class="nt-dot"></span>';
    btn.addEventListener("click", () => {
      applyLight(!document.body.classList.contains("nt-light"));
    });
    anchor.parentNode.insertBefore(btn, anchor);
  }

  applyLight(localStorage.getItem(LIGHT_KEY) === "1");
})();

;(() => {
  if (window.__themeSegmentedPicker) return;
  window.__themeSegmentedPicker = true;

  const LIGHT_KEY = "google_nt_light_v1";

  const st = document.createElement("style");
  st.textContent =
    "#lightToggleBtn{display:none!important}" +
    ".nt-theme-row{display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:12px;color:var(--text-main);font-size:15.5px}" +
    ".nt-theme-seg{margin-left:auto;display:inline-flex;padding:3px;border-radius:999px;background:#1b1d24;border:1px solid rgba(255,255,255,.1);gap:2px}" +
    ".nt-theme-opt{border:none;background:transparent;color:#9aa0a6;font-size:12.5px;padding:5px 10px;border-radius:999px;cursor:pointer;transition:background .16s ease,color .16s ease}" +
    ".nt-theme-opt:hover{color:#e8eaed}" +
    ".nt-theme-opt.active{background:#353945;color:#fff;box-shadow:0 1px 4px rgba(0,0,0,.35)}" +
    "body.nt-light .nt-theme-row{color:#1f232b}" +
    "body.nt-light .nt-theme-seg{background:#e4e9f2;border-color:rgba(31,35,43,.12)}" +
    "body.nt-light .nt-theme-opt{color:#5a6270}" +
    "body.nt-light .nt-theme-opt:hover{color:#1f232b}" +
    "body.nt-light .nt-theme-opt.active{background:#ffffff;color:#1a56db;box-shadow:0 1px 4px rgba(24,32,48,.14)}";
  document.head.appendChild(st);

  const anchor = document.getElementById("winterToggleBtn") || document.getElementById("drawerSettings");
  if (!anchor || !anchor.parentNode || document.getElementById("ntThemeRow")) return;

  const row = document.createElement("div");
  row.id = "ntThemeRow";
  row.className = "nt-theme-row";
  row.innerHTML =
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/>' +
      '<circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/>' +
      '<circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>' +
      '<circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/>' +
      '<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.43-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.12a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/>' +
    '</svg>' +
    '<span>Тема</span>' +
    '<div class="nt-theme-seg">' +
      '<button type="button" class="nt-theme-opt" data-mode="dark">Тёмная</button>' +
      '<button type="button" class="nt-theme-opt" data-mode="light">Светлая</button>' +
    '</div>';

  anchor.parentNode.insertBefore(row, anchor);

  const btns = Array.from(row.querySelectorAll(".nt-theme-opt"));
  function setMode(isLight) {
    document.body.classList.toggle("nt-light", isLight);
    localStorage.setItem(LIGHT_KEY, isLight ? "1" : "0");
    btns.forEach((b) => {
      b.classList.toggle("active", (b.dataset.mode === "light") === isLight);
    });
  }

  btns.forEach((b) => {
    b.addEventListener("click", () => setMode(b.dataset.mode === "light"));
  });

  setMode(localStorage.getItem(LIGHT_KEY) === "1");
})();

;(() => {
  if (window.__lightWinterPolish) return;
  window.__lightWinterPolish = true;

  const st = document.createElement("style");
  st.textContent =
    "body.nt-light.nt-winter #ntSnowCanvas,body.nt-light.nt-winter #ntCrystalCanvas{filter:brightness(0) saturate(100%) invert(26%) sepia(14%) saturate(720%) hue-rotate(182deg)!important;opacity:.55!important}" +
    "body.nt-light.nt-winter .nt-cap path[stroke='#202126']{stroke:#eef1f6!important}" +
    "body.nt-light.nt-winter .nt-snowdrift{filter:drop-shadow(0 2px 3px rgba(58,92,150,.32)) drop-shadow(0 -1px 0 rgba(120,152,208,.45))!important}" +
    "body.nt-light.nt-winter .nt-snowdrift path{fill:#ffffff!important;fill-opacity:1!important;stroke:#b7c9e8!important;stroke-width:.9!important}" +
    "body.nt-light.nt-winter #grid .tile.nt-snowy .icon::after{" +
      "background:radial-gradient(circle at 26% 72%,#ffffff 0 58%,transparent 60%)," +
        "radial-gradient(circle at 58% 66%,#f4f8ff 0 62%,transparent 64%)," +
        "radial-gradient(circle at 82% 76%,#e6effd 0 50%,transparent 52%)!important;" +
      "filter:drop-shadow(0 1px 1px rgba(96,132,192,.55)) drop-shadow(0 2px 3px rgba(24,32,48,.16))!important}";
  document.head.appendChild(st);
})();

;(() => {
  if (window.__ntPerfBoost) return;
  window.__ntPerfBoost = true;

  const st = document.createElement("style");
  st.textContent =
    ".search-box,.ai-drawer,.apps-menu{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}" +
    ".search-box{background:rgba(46,49,60,.96)!important}" +
    ".ai-drawer{background:rgba(32,34,42,.98)!important}" +
    ".apps-menu{background:rgba(35,38,47,.98)!important}" +
    "body.nt-light .search-box{background:rgba(255,255,255,.97)!important}" +
    "body.nt-light .ai-drawer{background:rgba(246,248,252,.98)!important}" +
    "body.nt-light .apps-menu{background:rgba(250,251,254,.99)!important}" +
    "body::before,.ai-btn{animation:none!important}" +
    ".logo{filter:none!important;text-shadow:0 8px 20px rgba(0,0,0,.42)!important}" +
    "body.nt-light .logo{filter:none!important;text-shadow:0 6px 16px rgba(24,32,48,.12)!important}" +
    "#ntSnowCanvas,#ntCrystalCanvas{filter:none!important;will-change:transform;transform:translateZ(0)}";
  document.head.appendChild(st);

  const origFill = CanvasRenderingContext2D.prototype.fill;
  CanvasRenderingContext2D.prototype.fill = function (...args) {
    if (
      (this.canvas.id === "ntSnowCanvas" || this.canvas.id === "ntCrystalCanvas") &&
      document.body.classList.contains("nt-light")
    ) {
      this.fillStyle = "rgba(63,74,94,0.34)";
    }
    return origFill.apply(this, args);
  };

  const origStroke = CanvasRenderingContext2D.prototype.stroke;
  CanvasRenderingContext2D.prototype.stroke = function (...args) {
    if (
      this.canvas.id === "ntCrystalCanvas" &&
      document.body.classList.contains("nt-light")
    ) {
      this.strokeStyle = "rgba(63,74,94,0.28)";
    }
    return origStroke.apply(this, args);
  };
})();

;(() => {
  if (window.__ntI18nLoaded) return;
  window.__ntI18nLoaded = true;

  const LANG_KEY = "google_nt_lang_v1";

  const dict = {
    ru: {
      mail: "Почта",
      images: "Картинки",
      aiMode: "Режим ИИ",
      placeholder: "Поиск в Google или ввод URL",
      newChat: "Новый чат",
      searchThreads: "Поиск цепочек",
      filterPh: "Поиск по цепочкам...",
      recent: "Недавние",
      empty: "Пока пусто",
      nothingFound: "Ничего не найдено",
      exportJson: "Экспорт JSON",
      importJson: "Импорт JSON",
      addShortcut: "Добавить ярлык",
      editShortcut: "Изменить ярлык",
      langLabel: "Язык",
      themeLabel: "Тема",
      dark: "Тёмная",
      light: "Светлая",
      winter: "Зимний режим",
      settings: "Настройки",
      collapse: "Свернуть панель",
      railTitle: "Мои запросы и поиск",
      appSearch: "Поиск",
      appMaps: "Карты",
      appDrive: "Диск",
      appTranslate: "Переводчик",
      appPhotos: "Фото",
      appCalendar: "Календарь",
      delTitle: "Скрыть из списка",
      editTitle: "Изменить или удалить",
      removeImg: "Убрать фото",
      namePh: "Название",
      urlPh: "URL",
      cancel: "Отмена",
      done: "Готово",
      del: "Удалить"
    },
    en: {
      mail: "Gmail",
      images: "Images",
      aiMode: "AI Mode",
      placeholder: "Search Google or type a URL",
      newChat: "New chat",
      searchThreads: "Search threads",
      filterPh: "Filter threads...",
      recent: "Recent",
      empty: "Nothing here yet",
      nothingFound: "No matches",
      exportJson: "Export JSON",
      importJson: "Import JSON",
      addShortcut: "Add shortcut",
      editShortcut: "Edit shortcut",
      langLabel: "Language",
      themeLabel: "Theme",
      dark: "Dark",
      light: "Light",
      winter: "Winter mode",
      settings: "Settings",
      collapse: "Collapse panel",
      railTitle: "Queries and search",
      appSearch: "Search",
      appMaps: "Maps",
      appDrive: "Drive",
      appTranslate: "Translate",
      appPhotos: "Photos",
      appCalendar: "Calendar",
      delTitle: "Hide from list",
      editTitle: "Edit or delete",
      removeImg: "Remove image",
      namePh: "Name",
      urlPh: "URL",
      cancel: "Cancel",
      done: "Done",
      del: "Delete"
    }
  };

  const st = document.createElement("style");
  st.textContent =
    ".nt-lang-row{display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:12px;color:var(--text-main);font-size:15.5px}" +
    ".nt-lang-seg{margin-left:auto;display:inline-flex;padding:3px;border-radius:999px;background:#1b1d24;border:1px solid rgba(255,255,255,.1);gap:2px}" +
    ".nt-lang-opt{border:none;background:transparent;color:#9aa0a6;font-size:12.5px;padding:5px 11px;border-radius:999px;cursor:pointer;transition:background .16s ease,color .16s ease}" +
    ".nt-lang-opt:hover{color:#e8eaed}" +
    ".nt-lang-opt.active{background:#353945;color:#fff;box-shadow:0 1px 4px rgba(0,0,0,.35)}" +
    "body.nt-light .nt-lang-row{color:#1f232b}" +
    "body.nt-light .nt-lang-seg{background:#e4e9f2;border-color:rgba(31,35,43,.12)}" +
    "body.nt-light .nt-lang-opt{color:#5a6270}" +
    "body.nt-light .nt-lang-opt:hover{color:#1f232b}" +
    "body.nt-light .nt-lang-opt.active{background:#ffffff;color:#1a56db;box-shadow:0 1px 4px rgba(24,32,48,.14)}";
  document.head.appendChild(st);

  function setButtonLabel(btn, text) {
    if (!btn) return;
    const sp = btn.querySelector(":scope > span:not(.nt-dot)");
    if (sp) {
      sp.textContent = text;
      return;
    }
    for (const node of btn.childNodes) {
      if (node.nodeType === 3 && node.nodeValue.trim()) {
        node.nodeValue = " " + text;
        return;
      }
    }
  }

  function applyLang(lang) {
    const code = lang === "en" ? "en" : "ru";
    const t = dict[code];
    window.__ntLang = code;
    document.documentElement.lang = code;
    localStorage.setItem(LANG_KEY, code);

    const topMail = document.getElementById("topMail");
    const topImages = document.getElementById("topImages");
    if (topMail) topMail.textContent = t.mail;
    if (topImages) topImages.textContent = t.images;

    const aiBtn = document.getElementById("aiBtn");
    if (aiBtn) setButtonLabel(aiBtn, t.aiMode);

    const qInput = document.getElementById("queryInput");
    if (qInput) qInput.placeholder = t.placeholder;

    const railLabs = document.getElementById("railLabs");
    if (railLabs) {
      railLabs.title = t.newChat;
      railLabs.setAttribute("aria-label", t.newChat);
    }
    const railGoogle = document.getElementById("railGoogle");
    if (railGoogle) railGoogle.title = t.railTitle;

    const drawerClose = document.getElementById("drawerCloseBtn");
    if (drawerClose) drawerClose.title = t.collapse;

    setButtonLabel(document.getElementById("newChatBtn"), t.newChat);
    setButtonLabel(document.getElementById("toggleFilterBtn"), t.searchThreads);
    setButtonLabel(document.getElementById("drawerAddShortcutBtn"), t.addShortcut);
    setButtonLabel(document.getElementById("winterToggleBtn"), t.winter);
    setButtonLabel(document.getElementById("drawerSettings"), t.settings);

    const filter = document.getElementById("drawerFilter");
    if (filter) filter.placeholder = t.filterPh;

    const sec = document.querySelector(".drawer-section");
    if (sec) sec.textContent = t.recent;

    const exp = document.getElementById("exportShortcutsBtn");
    const imp = document.getElementById("importShortcutsBtn");
    if (exp) exp.textContent = t.exportJson;
    if (imp) imp.textContent = t.importJson;

    const themeRow = document.getElementById("ntThemeRow");
    if (themeRow) {
      const sp = themeRow.querySelector(":scope > span");
      if (sp) sp.textContent = t.themeLabel;
      const darkBtn = themeRow.querySelector('[data-mode="dark"]');
      const lightBtn = themeRow.querySelector('[data-mode="light"]');
      if (darkBtn) darkBtn.textContent = t.dark;
      if (lightBtn) lightBtn.textContent = t.light;
    }

    const langRow = document.getElementById("ntLangRow");
    if (langRow) {
      const sp = langRow.querySelector(":scope > span");
      if (sp) sp.textContent = t.langLabel;
      langRow.querySelectorAll(".nt-lang-opt").forEach((b) => {
        b.classList.toggle("active", b.dataset.lang === code);
      });
    }

    const empty = document.querySelector(".recent-empty");
    if (empty) {
      empty.textContent = filter && filter.value.trim() ? t.nothingFound : t.empty;
    }

    const scName = document.getElementById("scName");
    const scUrl = document.getElementById("scUrl");
    const scCancel = document.getElementById("scCancel");
    const scSave = document.getElementById("scSave");
    const scDelete = document.getElementById("scDelete");
    if (scName) scName.placeholder = t.namePh;
    if (scUrl) scUrl.placeholder = t.urlPh;
    if (scCancel) scCancel.textContent = t.cancel;
    if (scSave) scSave.textContent = t.done;
    if (scDelete) scDelete.textContent = t.del;

    const appMap = {
      "Поиск": t.appSearch, "Search": t.appSearch,
      "Карты": t.appMaps, "Maps": t.appMaps,
      "Диск": t.appDrive, "Drive": t.appDrive,
      "Переводчик": t.appTranslate, "Translate": t.appTranslate,
      "Фото": t.appPhotos, "Photos": t.appPhotos,
      "Календарь": t.appCalendar, "Calendar": t.appCalendar
    };
    document.querySelectorAll("#appsMenu a span").forEach((el) => {
      const cur = el.textContent.trim();
      if (appMap[cur]) el.textContent = appMap[cur];
    });
  }

  const origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    if (typeof input === "string" && input.includes("/complete/search")) {
      const hl = window.__ntLang === "en" ? "en" : "ru";
      input = input.replace(/([?&]hl=)(ru|en)\b/, "$1" + hl);
    }
    return origFetch(input, init);
  };

  const anchor =
    document.getElementById("ntThemeRow") ||
    document.getElementById("winterToggleBtn") ||
    document.getElementById("drawerSettings");

  if (anchor && anchor.parentNode && !document.getElementById("ntLangRow")) {
    const row = document.createElement("div");
    row.id = "ntLangRow";
    row.className = "nt-lang-row";
    row.innerHTML =
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="12" cy="12" r="9"/>' +
        '<path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>' +
      '</svg>' +
      '<span>Язык</span>' +
      '<div class="nt-lang-seg">' +
        '<button type="button" class="nt-lang-opt" data-lang="ru">RU</button>' +
        '<button type="button" class="nt-lang-opt" data-lang="en">EN</button>' +
      '</div>';
    anchor.parentNode.insertBefore(row, anchor);

    row.querySelectorAll(".nt-lang-opt").forEach((btn) => {
      btn.addEventListener("click", () => applyLang(btn.dataset.lang));
    });
  }

  const saved = localStorage.getItem(LANG_KEY);
  const initial = saved === "en" || saved === "ru" ? saved : "en";
  applyLang(initial);
})();

;(() => {
  if (window.__ntCustomPanelLoaded) return;
  window.__ntCustomPanelLoaded = true;

  const CUSTOM_KEY = "google_nt_custom_v1";
  const defaults = {
    logoColor: "mono",
    accent: "#8ab4f8",
    bgStyle: "glow",
    logoSize: 108,
    showGrid: true
  };

  let cfg = { ...defaults };
  try {
    const saved = JSON.parse(localStorage.getItem(CUSTOM_KEY) || "{}");
    if (saved && typeof saved === "object") cfg = { ...defaults, ...saved };
  } catch {}

  const accents = ["#8ab4f8", "#c58af9", "#81c995", "#fdd663", "#f28b82"];
  const logoPalette = ["#4285f4", "#ea4335", "#fbbc05", "#4285f4", "#34a853", "#ea4335"];

  const st = document.createElement("style");
  st.textContent =
    ":root{--nt-accent:#8ab4f8}" +
    ".nt-cust-toggle{display:flex;align-items:center;gap:12px;width:100%;padding:9px 12px;border-radius:12px;border:none;background:transparent;color:var(--text-main);font-size:15.5px;text-align:left;cursor:pointer;transition:background .14s}" +
    ".nt-cust-toggle:hover{background:var(--bg-hover)}" +
    ".nt-cust-arrow{margin-left:auto;font-size:13px;color:#9aa0a6;transition:transform .18s ease}" +
    ".nt-cust-toggle.open .nt-cust-arrow{transform:rotate(180deg)}" +
    ".nt-cust-box{display:none;flex-direction:column;gap:9px;margin:2px 6px 6px;padding:10px;border-radius:12px;background:rgba(20,22,28,.58);border:1px solid rgba(255,255,255,.07)}" +
    ".nt-cust-box.open{display:flex}" +
    ".nt-cust-line{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;color:#9aa0a6}" +
    ".nt-cust-seg{display:inline-flex;padding:2px;border-radius:999px;background:#181a20;border:1px solid rgba(255,255,255,.09);gap:2px}" +
    ".nt-cust-opt{border:none;background:transparent;color:#9aa0a6;font-size:11.5px;padding:4px 8px;border-radius:999px;cursor:pointer;transition:background .14s,color .14s}" +
    ".nt-cust-opt:hover{color:#e8eaed}" +
    ".nt-cust-opt.active{background:#343844;color:#fff}" +
    ".nt-swatches{display:inline-flex;align-items:center;gap:6px}" +
    ".nt-swatch{width:17px;height:17px;border-radius:50%;border:2px solid transparent;padding:0;cursor:pointer;transition:transform .14s,border-color .14s}" +
    ".nt-swatch:hover{transform:scale(1.12)}" +
    ".nt-swatch.active{border-color:#ffffff;transform:scale(1.12)}" +
    ".nt-cust-range{width:118px;accent-color:var(--nt-accent);cursor:pointer}" +
    ".nt-cust-reset{margin-top:2px;padding:6px 8px;border-radius:8px;border:1px solid rgba(255,255,255,.09);background:transparent;color:#9aa0a6;font-size:12px;cursor:pointer;transition:background .14s,color .14s}" +
    ".nt-cust-reset:hover{background:rgba(255,255,255,.06);color:#e8eaed}" +
    ".search-box:focus-within{border-color:var(--nt-accent)!important}" +
    "#grid .tile:hover .icon{border-color:var(--nt-accent)!important}" +
    "body.nt-hide-grid #grid{opacity:0!important;pointer-events:none!important}" +
    "body.nt-logo-hidden .logo{opacity:0!important;pointer-events:none!important}" +
    "html:has(body.nt-bg-plain),body.nt-bg-plain{background-image:none!important}" +
    "html:has(body.nt-bg-dots),body.nt-bg-dots{background-image:radial-gradient(rgba(255,255,255,.055) 1px,transparent 1px)!important;background-size:26px 26px!important}" +
    "body.nt-light.nt-bg-dots{background-image:radial-gradient(rgba(31,35,43,.09) 1px,transparent 1px)!important;background-size:26px 26px!important}" +
    "body.nt-light .nt-cust-toggle{color:#1f232b}" +
    "body.nt-light .nt-cust-toggle:hover{background:rgba(31,35,43,.06)}" +
    "body.nt-light .nt-cust-box{background:rgba(228,233,242,.68);border-color:rgba(31,35,43,.1)}" +
    "body.nt-light .nt-cust-line{color:#525a68}" +
    "body.nt-light .nt-cust-seg{background:#dce2ee;border-color:rgba(31,35,43,.1)}" +
    "body.nt-light .nt-cust-opt{color:#525a68}" +
    "body.nt-light .nt-cust-opt.active{background:#fff;color:#1f232b}" +
    "body.nt-light .nt-swatch.active{border-color:#1f232b}" +
    "body.nt-light .nt-cust-reset{border-color:rgba(31,35,43,.14);color:#525a68}";
  document.head.appendChild(st);

  function renderLogoText() {
    const logo = document.querySelector(".logo");
    if (!logo) return;
    const cap = logo.querySelector(".nt-cap");
    const raw = (logo.dataset.ntRawText || logo.textContent || "Google").trim() || "Google";
    logo.dataset.ntRawText = raw;

    logo.querySelectorAll(".nt-logo-ch").forEach((el) => el.remove());
    Array.from(logo.childNodes).forEach((node) => {
      if (node.nodeType === 3) node.remove();
    });

    const frag = document.createDocumentFragment();
    Array.from(raw).forEach((ch, idx) => {
      const sp = document.createElement("span");
      sp.className = "nt-logo-ch";
      sp.textContent = ch;
      if (cfg.logoColor === "color") {
        sp.style.color = logoPalette[idx % logoPalette.length];
      }
      frag.appendChild(sp);
    });
    if (cap) logo.insertBefore(frag, cap);
    else logo.appendChild(frag);
  }

  function applyConfig() {
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(cfg));
    document.documentElement.style.setProperty("--nt-accent", cfg.accent);

    const logo = document.querySelector(".logo");
    if (logo) {
      logo.style.setProperty("font-size", cfg.logoSize + "px", "important");
      if (cfg.logoColor !== "hidden") renderLogoText();
    }

    document.body.classList.toggle("nt-logo-hidden", cfg.logoColor === "hidden");
    document.body.classList.toggle("nt-hide-grid", !cfg.showGrid);
    document.body.classList.toggle("nt-bg-plain", cfg.bgStyle === "plain");
    document.body.classList.toggle("nt-bg-dots", cfg.bgStyle === "dots");

    const box = document.getElementById("ntCustBox");
    if (box) {
      box.querySelectorAll("[data-logo]").forEach((b) => b.classList.toggle("active", b.dataset.logo === cfg.logoColor));
      box.querySelectorAll("[data-bg]").forEach((b) => b.classList.toggle("active", b.dataset.bg === cfg.bgStyle));
      box.querySelectorAll("[data-grid]").forEach((b) => b.classList.toggle("active", (b.dataset.grid === "1") === cfg.showGrid));
      box.querySelectorAll(".nt-swatch").forEach((b) => b.classList.toggle("active", b.dataset.color === cfg.accent));
      const range = box.querySelector("#ntLogoRange");
      if (range && +range.value !== +cfg.logoSize) range.value = String(cfg.logoSize);
    }
  }

  function updateLabels() {
    const en = window.__ntLang === "en" || document.documentElement.lang === "en";
    const tgl = document.getElementById("ntCustToggleLabel");
    if (tgl) tgl.textContent = en ? "Appearance" : "Оформление";
    const map = en
      ? {
          lblLogo: "Logo",
          lblAccent: "Accent",
          lblBg: "Backdrop",
          lblSize: "Logo size",
          lblGrid: "Shortcuts",
          logoMono: "Mono",
          logoColor: "Color",
          logoHidden: "Hide",
          bgGlow: "Glow",
          bgDots: "Dots",
          bgPlain: "Flat",
          gridOn: "Show",
          gridOff: "Hide",
          reset: "Reset style"
        }
      : {
          lblLogo: "Логотип",
          lblAccent: "Акцент",
          lblBg: "Фон",
          lblSize: "Размер лого",
          lblGrid: "Ярлыки",
          logoMono: "Белый",
          logoColor: "Цветной",
          logoHidden: "Скрыт",
          bgGlow: "Ореол",
          bgDots: "Точки",
          bgPlain: "Чистый",
          gridOn: "Есть",
          gridOff: "Скрыть",
          reset: "Сбросить вид"
        };
    Object.keys(map).forEach((id) => {
      const el = document.getElementById("ntC_" + id);
      if (el) el.textContent = map[id];
    });
  }

  const anchor = document.getElementById("winterToggleBtn") || document.getElementById("drawerSettings");
  if (anchor && anchor.parentNode && !document.getElementById("ntCustToggle")) {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.id = "ntCustToggle";
    toggle.className = "nt-cust-toggle";
    toggle.innerHTML =
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>' +
      '</svg>' +
      '<span id="ntCustToggleLabel">Оформление</span>' +
      '<span class="nt-cust-arrow">▾</span>';

    const box = document.createElement("div");
    box.id = "ntCustBox";
    box.className = "nt-cust-box";
    box.innerHTML =
      '<div class="nt-cust-line"><span id="ntC_lblLogo">Логотип</span><div class="nt-cust-seg">' +
        '<button type="button" class="nt-cust-opt" id="ntC_logoMono" data-logo="mono">Белый</button>' +
        '<button type="button" class="nt-cust-opt" id="ntC_logoColor" data-logo="color">Цветной</button>' +
        '<button type="button" class="nt-cust-opt" id="ntC_logoHidden" data-logo="hidden">Скрыт</button>' +
      '</div></div>' +
      '<div class="nt-cust-line"><span id="ntC_lblAccent">Акцент</span><div class="nt-swatches">' +
        accents.map((hex) => '<button type="button" class="nt-swatch" data-color="' + hex + '" style="background:' + hex + '"></button>').join("") +
      '</div></div>' +
      '<div class="nt-cust-line"><span id="ntC_lblBg">Фон</span><div class="nt-cust-seg">' +
        '<button type="button" class="nt-cust-opt" id="ntC_bgGlow" data-bg="glow">Ореол</button>' +
        '<button type="button" class="nt-cust-opt" id="ntC_bgDots" data-bg="dots">Точки</button>' +
        '<button type="button" class="nt-cust-opt" id="ntC_bgPlain" data-bg="plain">Чистый</button>' +
      '</div></div>' +
      '<div class="nt-cust-line"><span id="ntC_lblSize">Размер лого</span>' +
        '<input type="range" id="ntLogoRange" class="nt-cust-range" min="72" max="132" step="2" value="' + cfg.logoSize + '">' +
      '</div>' +
      '<div class="nt-cust-line"><span id="ntC_lblGrid">Ярлыки</span><div class="nt-cust-seg">' +
        '<button type="button" class="nt-cust-opt" id="ntC_gridOn" data-grid="1">Есть</button>' +
        '<button type="button" class="nt-cust-opt" id="ntC_gridOff" data-grid="0">Скрыть</button>' +
      '</div></div>' +
      '<button type="button" class="nt-cust-reset" id="ntC_reset">Сбросить вид</button>';

    anchor.parentNode.insertBefore(toggle, anchor);
    anchor.parentNode.insertBefore(box, anchor);

    toggle.addEventListener("click", () => {
      const open = !box.classList.contains("open");
      box.classList.toggle("open", open);
      toggle.classList.toggle("open", open);
    });

    box.querySelectorAll("[data-logo]").forEach((b) => {
      b.addEventListener("click", () => { cfg.logoColor = b.dataset.logo; applyConfig(); });
    });
    box.querySelectorAll("[data-bg]").forEach((b) => {
      b.addEventListener("click", () => { cfg.bgStyle = b.dataset.bg; applyConfig(); });
    });
    box.querySelectorAll("[data-grid]").forEach((b) => {
      b.addEventListener("click", () => { cfg.showGrid = b.dataset.grid === "1"; applyConfig(); });
    });
    box.querySelectorAll(".nt-swatch").forEach((b) => {
      b.addEventListener("click", () => { cfg.accent = b.dataset.color; applyConfig(); });
    });
    box.querySelector("#ntLogoRange").addEventListener("input", (e) => {
      cfg.logoSize = +e.target.value || 108;
      applyConfig();
    });
    box.querySelector("#ntC_reset").addEventListener("click", () => {
      cfg = { ...defaults };
      applyConfig();
    });
  }

  document.addEventListener("click", (e) => {
    if (e.target && e.target.closest(".nt-lang-opt")) {
      setTimeout(updateLabels, 0);
    }
  });

  applyConfig();
  updateLabels();
})();

;(() => {
  if (window.__ntSiteTogglesLoaded) return;
  window.__ntSiteTogglesLoaded = true;

  const KEY = "ntDisabledSites";
  const sites = [
    { id: "search", ru: "Поиск", en: "Search" },
    { id: "images", ru: "Картинки", en: "Images" },
    { id: "gmail", ru: "Gmail", en: "Gmail" },
    { id: "drive", ru: "Диск", en: "Drive" },
    { id: "translate", ru: "Переводчик", en: "Translate" },
    { id: "photos", ru: "Фото", en: "Photos" },
    { id: "calendar", ru: "Календарь", en: "Calendar" },
    { id: "gemini", ru: "Gemini", en: "Gemini" },
    { id: "maps", ru: "Карты", en: "Maps" },
    { id: "wiki", ru: "Википедия", en: "Wikipedia" }
  ];

  const st = document.createElement("style");
  st.textContent =
    ".nt-sites-head{font-size:12px;color:#9aa0a6;margin-top:2px}" +
    ".nt-sites-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}" +
    ".nt-site-chip{border:1px solid rgba(255,255,255,.08);background:#181a20;color:#767d8a;font-size:11.5px;padding:5px 7px;border-radius:8px;cursor:pointer;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:background .14s,color .14s,border-color .14s}" +
    ".nt-site-chip:hover{color:#e8eaed;border-color:rgba(255,255,255,.18)}" +
    ".nt-site-chip.on{background:#2d3240;color:#e8eaed;border-color:var(--nt-accent,#8ab4f8)}" +
    "body.nt-light .nt-sites-head{color:#525a68}" +
    "body.nt-light .nt-site-chip{background:#e4e9f2;border-color:rgba(31,35,43,.1);color:#687080}" +
    "body.nt-light .nt-site-chip.on{background:#ffffff;color:#1f232b;border-color:var(--nt-accent,#4285f4)}";
  document.head.appendChild(st);

  const box = document.getElementById("ntCustBox");
  const resetBtn = document.getElementById("ntC_reset");
  if (!box || !resetBtn || document.getElementById("ntSitesGrid")) return;

  const head = document.createElement("div");
  head.id = "ntSitesHead";
  head.className = "nt-sites-head";

  const grid = document.createElement("div");
  grid.id = "ntSitesGrid";
  grid.className = "nt-sites-grid";

  box.insertBefore(head, resetBtn);
  box.insertBefore(grid, resetBtn);

  let disabled = new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (Array.isArray(raw)) disabled = new Set(raw);
  } catch {}

  function save() {
    const arr = Array.from(disabled);
    localStorage.setItem(KEY, JSON.stringify(arr));
    if (window.chrome && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ [KEY]: arr });
    }
  }

  function render() {
    const en = window.__ntLang === "en" || document.documentElement.lang === "en";
    head.textContent = en ? "Site tone (F5 to apply)" : "Фон на сайтах (после F5)";
    grid.innerHTML = "";
    sites.forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nt-site-chip" + (disabled.has(s.id) ? "" : " on");
      btn.textContent = en ? s.en : s.ru;
      btn.addEventListener("click", () => {
        if (disabled.has(s.id)) disabled.delete(s.id);
        else disabled.add(s.id);
        save();
        render();
      });
      grid.appendChild(btn);
    });
  }

  if (window.chrome && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get([KEY], (res) => {
      if (Array.isArray(res && res[KEY])) {
        disabled = new Set(res[KEY]);
        localStorage.setItem(KEY, JSON.stringify(res[KEY]));
        render();
      }
    });
  }

  resetBtn.addEventListener("click", () => {
    disabled.clear();
    save();
    render();
  });

  document.addEventListener("click", (e) => {
    if (e.target && e.target.closest(".nt-lang-opt")) {
      setTimeout(render, 0);
    }
  });

  render();
})();
;(() => {
  document.documentElement.setAttribute("data-nt-ready", "1");
})();
