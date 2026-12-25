# taimei886.tw — Tai Mei (台妹) Artist Archive

Canonical source for Tai Mei's personal artist portfolio at **https://taimei886.tw/**.

## Architecture
- Zero-build static site (`index.html`, `styles.css`, `app.js`, `data.js`, `media/`). Works both over HTTP (`serve.cjs` on `:4173`) and directly offline via `file://`.
- **Palettes:** `gallery` (Gallery White · 白牆, default) and `darkroom` (Darkroom · 暗房).
- **Typography:** Locked to Serif (`Newsreader` + `Noto Serif TC` + `IBM Plex Mono`).
- **Brand Mark:** `media/taimei-seal.png` (locked `F1` calligraphic-taper circular vermilion `白文 小篆 台妹` with transparent cutouts; master at `vault/projects/tai-mei/brand/taimei-seal-final.png`).

## Standing Editorial & Privacy Rules
- **No captions under artworks** — keep walls uncluttered; optional notes stay tucked inside the fullscreen lightbox toggle.
- **"Spirit", never "spiritual"** when describing Glitch as a Spirit.
- **Keep off the public site:** Casey Reas (`caesuras.tez`), Tai Mei's real legal/bank chop (`C1`), handwritten legal signature, home address, phone number, and D&B/teaching emails.
- **Public prose gate:** Run a separate cold `edit-thinking-tics` pass on any new or edited English/Traditional Chinese copy before deploying.
- **Originals untouched:** Never modify source files on `D:\`, `E:\`, `F:\`, or `Documents\Glitch Temple\`; always export web-optimized `.webp` / `.mp4` copies into `media/`.

## Local Preview & Deploy Package
- Local preview (detached on Windows): `Start-Process explorer.exe -ArgumentList '"C:\codex-glitch\tai-mei-site\start-preview.vbs"'` → `http://127.0.0.1:4173/`
- Public deploy package (excludes `serve.cjs`, `start-preview.vbs`, `README.md`): `C:\codex-glitch\tai-mei-site-deploy\` & `C:\codex-glitch\taimei886-site-deploy.zip` (Cloudflare Pages).
