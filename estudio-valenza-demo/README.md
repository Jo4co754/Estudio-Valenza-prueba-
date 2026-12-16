# Estudio Valenza (portfolio demo)

Static website in HTML, CSS and JavaScript, with no frameworks or libraries. All data is fictitious. The site copy is in Spanish on purpose, since the intended audience is in Uruguay.

## What's inside
- `index.html`, `css/styles.css`, `js/main.js`, `js/escena3d.js` (3D viewer, downloaded only when the button is tapped)
- `netlify.toml` (Netlify configuration)
- `DESIGN.md` (design direction and the rationale for each decision) and `docs/` (audit report). They are published with the site; they are harmless, but you can leave them out of the public repository.
- `privacidad.html`, `terminos.html`, `cookies.html`, `404.html` (privacy, terms, cookies and 404 pages)
- `img/` (responsive WebP, favicon, social sharing image), `fonts/` (fonts hosted on the site itself)
- `_headers` (security and caching), `robots.txt`, `sitemap.xml`, `llms.txt`

## Try it on your computer
Open the folder in VS Code and use Live Server (Go Live). To see the hero scroll effect, use a window wider than 900 px.

## Deploy (Cloudflare Pages or Netlify)
1. Upload the files to a private GitHub repository. `index.html` must sit at the **root** of the repository.
2. Cloudflare Pages: Create > Pages > Connect to Git. Leave the build command and the output directory empty.
   Netlify: Add new site > Import an existing project. The `netlify.toml` file already contains the configuration (no build, publish the root).
3. Both pick up `_headers` and `404.html` automatically.

### If Netlify fails with `Script not found "build"`
Netlify keeps the "Build command" and the "Publish directory" from a previous deploy (for example `bun run build` and `dist` from a React project).
This site is not compiled. In Netlify: Site configuration > Build & deploy > Build settings > Edit settings: empty Build command, Publish directory `.`, save, and under Deploys use "Clear cache and deploy site".
Also delete the leftovers of the previous project from the repository (`package.json`, `bun.lock`, `src/`, `server.ts`, `vite.config.ts`).

## Replace before using it with a real client
- `estudio-valenza-demo.pages.dev` with the real domain: in `index.html` (canonical, og:url, og:image, JSON-LD), `sitemap.xml`, `robots.txt` and `llms.txt`.
- `TU_ID_DE_FORMSPREE` in the form's `action` (`index.html`). As long as it contains that text, the form validates but does NOT send, and it says so.
- `noindex, nofollow` with `index, follow, max-image-preview:large` (the `<meta name="robots">` in `index.html`). Only once the data is real.
- Fictitious data (name, address, phone, email, opening hours, reviews, prices, figures) and the AI-generated images.
- Legal texts: have them reviewed by a lawyer ([REVISAR], i.e. "to be reviewed").
- If you change the inline script in the `<head>` of `index.html`, recompute the `sha256` hash of the Content-Security-Policy in `_headers`.

## How the motion is designed
- Soft reveal of sections: IntersectionObserver, opacity and transform only.
- Scroll-driven hero: only on screens of 900 px or wider and without `prefers-reduced-motion`. On mobile it stays static.
- Photo and review loops: pure CSS with a pause button. With reduced motion or without JavaScript they become a strip that scrolls with a finger or the mouse.

## 3D viewer
- `js/escena3d.js` is Three.js 0.187.0 bundled with esbuild (only what the scene uses). It weighs about 136 KB compressed and is requested only when "Ver el pabellón en 3D" ("View the pavilion in 3D") is tapped.
- Without WebGL the button does not appear. With reduced motion the viewer works, but it has no animations of its own: only what the person moves, moves.
- To regenerate it: `npm i three@0.187.0 esbuild` and `npx esbuild escena3d.js --bundle --minify --format=esm --target=es2020 --outfile=js/escena3d.js`.
- Three.js passed the AgentAvow review (Safe to connect, 88/100, 14/12/2026).
