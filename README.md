# Custom New Tab

[Читать на русском](README.ru.md)

An unofficial Manifest V3 start page for Chrome, Thorium, and other Chromium browsers inspired by Google, built from scratch without extra bottom bars and with a few small quality-of-life tweaks. It also applies calm graphite tones (customizable if you like) to selected Google services and Wikipedia.

## Features

- Removes the bottom footer and extra buttons from the search bar; suggestions pull from history, domains, autocomplete, and Wikipedia OpenSearch.
- Pasting multiple images with `Ctrl + V` stacks them under the search bar first (so you can add text), then merges them into a row or `2x2` grid before sending.
- Page settings (`RU / EN` language, dark and light themes, logo and backdrop styling, winter mode, and adding or moving shortcuts via JSON) live in the side drawer opened by the `G` icon in the top-left corner.
- Expanded customization: extra accent colors, `2x3` backdrop and palette grids, background opacity slider (`20%–100%`), smooth transitions for the Google logo and shortcuts grid, and a reset button that clears theme settings without touching saved shortcuts.
- Optional toggles (off by default, available under Appearance with `i` tooltips): date and time above the logo, accent-colored cursor glow with adjustable radius (`40px–720px`), and support for the system reduced-motion preference.
- Shortcuts support drag-and-drop reordering and searching by site name; press `/` or `Ctrl + K` to focus the search bar.

## Installation

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and select the project folder (without `.bak` files).
3. Open a new tab (`Ctrl + T`). If your browser opens regular Google on startup, set `chrome://settings/onStartup` to open the New Tab page; in newer Chrome versions, you can hide the bottom customize bar by right-clicking it.

---

Made for personal use and generated entirely with AI. Not affiliated with Google or Wikipedia.

ps: this is my very first repository on GitHub overall, hope it gets at least a bit of traction — feel free to tweak the code however you want, I don't mind ;_;. Visual or other bugs are possible even though I tried to iron them out (and again, it's AI-made), so if you spot even a tiny flaw, I'm happy to polish it further, it's no trouble at all ^____^
