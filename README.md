# Custom New Tab

[Читать на русском](README.ru.md)

An unofficial New Tab page (Manifest V3) for Chrome, Thorium, and other Chromium browsers inspired by Google's layout, built from scratch without the bottom clutter and with a few small tweaks. It also applies calm graphite tones (customizable if you want) to several Google services and Wikipedia, plus minor tweaks for YouTube.

## What's inside

- No bottom footer or extra search bar buttons; suggestions pull from history, domains, autocomplete, and Wikipedia OpenSearch.
- Multiple images pasted with `Ctrl + V` stay below the input so you can add text first, then merge into a row or `2x2` grid on submit.
- Page settings (`RU / EN` language, dark and light themes, logo and backdrop options, winter mode, shortcut creation, and JSON export/import) live in the slide-out panel opened via the `G` icon in the top-left corner.
- Shortcuts support drag-and-drop and site lookup by name; `/` or `Ctrl + K` focuses the search bar.

## Install

1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select the project folder (excluding `.bak` files).
3. Open a new tab (`Ctrl + T`). If the browser opens regular Google on startup, switch `chrome://settings/onStartup` to open the New Tab page; the built-in footer in newer Chrome versions can be hidden via right-click.

---

Made for personal use; the entire extension is AI-generated. Not affiliated with Google, YouTube, or Wikipedia.

ps: this is my very first GitHub repo, hope it gets at least a little traction, feel free to tweak the code however you like, I don't mind ;_;. There might be some visual or other bugs — I tried to iron them out, and again it was made with AI. If you spot even a tiny flaw, I'm happy to polish the extension as far as it can go, no trouble at all ^____^
