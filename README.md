# VisiCraft — Visual Accessibility & Customer Experience Studio

Vanilla HTML/CSS/JS (ES modules) + Three.js. No build step.

## Run locally (IMPORTANT: do not double-click index.html)
Easiest: double-click `start.bat` (Windows) or run `sh start.sh` (Mac/Linux), then open http://localhost:8080.

ES modules, the service worker and the 3D models need an HTTP server (not `file://`):

    cd visicraft
    python3 -m http.server 8080      # or: npx serve .

Open http://localhost:8080. **Internet is needed on the first visit**: Three.js 0.160.0 loads from jsDelivr, then the service worker caches it for offline use.

## Structure
- `index.html` shell, importmap, SVG color-vision filter, dialog
- `css/style.css` design tokens, 4 interface styles, responsive nav (sidebar / rail / bottom tabs)
- `js/app.js` router + 7 views (Dashboard, Contrast, Vision, Design, Challenges, Analytics, Settings)
- `js/color.js` WCAG luminance/contrast, HSL/RGB/HEX, accessible-color solver, Machado (2009) CVD matrices
- `js/store.js` persisted state (localStorage), settings → `data-*` attributes, badges, score
- `js/scenes.js` Three.js scene factory (lazy-loaded, one scene at a time, disposed on route change)
- `sw.js`, `manifest.json` PWA: shell precache, versioned caches, CDN caching, `.glb` never cached
- `assets/models/` your `bubble_island.glb` (22 MB) and `fish.glb`

## Notes
- Neither GLB contains animation clips, so both move procedurally. `AnimationMixer` is wired in and plays clips if you swap in animated models.
- The fish compare view copies the WebGL frame onto a 2D canvas filtered with an SVG `feColorMatrix` and clips it with the divider.
- All scores and charts derive from your recorded activity; nothing is pre-filled.
- To invalidate the offline cache after edits, bump `V` in `sw.js`.
