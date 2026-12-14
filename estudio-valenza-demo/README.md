# Estudio Valenza (demo de portfolio)

Web estática en HTML, CSS y JavaScript, sin frameworks ni librerías. Todos los datos son ficticios.

## Qué hay adentro
- `index.html`, `css/styles.css`, `js/main.js`, `js/escena3d.js` (visor 3D, se descarga solo al tocar el botón)
- `netlify.toml` (configuración de Netlify)
- `DESIGN.md` (dirección de diseño y razón de cada decisión) y `docs/` (informe de la auditoría). Se publican con el sitio; son inofensivos, pero podés dejarlos fuera del repositorio público.
- `privacidad.html`, `terminos.html`, `cookies.html`, `404.html`
- `img/` (WebP responsive, favicon, imagen para compartir), `fonts/` (tipografías alojadas en el propio sitio)
- `_headers` (seguridad y caché), `robots.txt`, `sitemap.xml`, `llms.txt`

## Probar en tu compu
Abrí la carpeta en VS Code y usá Live Server (Go Live). Para ver el scroll del hero, usá una ventana de más de 900 px de ancho.

## Publicar (Cloudflare Pages o Netlify)
1. Subí los archivos a un repositorio privado de GitHub. `index.html` tiene que quedar en la **raíz** del repositorio.
2. Cloudflare Pages: Create > Pages > Connect to Git. Build command vacío y directorio de salida vacío.
   Netlify: Add new site > Import an existing project. El archivo `netlify.toml` ya trae la configuración (sin build, publicar la raíz).
3. Los dos leen `_headers` y `404.html` solos.

### Si Netlify falla con `Script not found "build"`
Netlify conserva el "Build command" y el "Publish directory" de un deploy anterior (por ejemplo `bun run build` y `dist` de un proyecto con React).
Esta web no se compila. En Netlify: Site configuration > Build & deploy > Build settings > Edit settings: Build command vacío, Publish directory `.`, guardar, y en Deploys usar "Clear cache and deploy site".
Además borrá del repositorio los restos del proyecto anterior (`package.json`, `bun.lock`, `src/`, `server.ts`, `vite.config.ts`).

## Reemplazar antes de usarla con un cliente real
- `estudio-valenza-demo.pages.dev` por el dominio real: en `index.html` (canonical, og:url, og:image, JSON-LD), `sitemap.xml`, `robots.txt` y `llms.txt`.
- `TU_ID_DE_FORMSPREE` en el `action` del formulario (`index.html`). Mientras tenga ese texto, el formulario valida pero NO envía, y lo dice.
- `noindex, nofollow` por `index, follow, max-image-preview:large` (el `<meta name="robots">` de `index.html`). Solo cuando los datos sean reales.
- Datos ficticios (nombre, dirección, teléfono, correo, horario, reseñas, precios, cifras) y las imágenes generadas con IA.
- Textos legales: revisarlos con un abogado ([REVISAR]).
- Si cambiás el script inline del `<head>` de `index.html`, recalculá el hash `sha256` de la Content-Security-Policy en `_headers`.

## Cómo está pensado el movimiento
- Aparición suave de secciones: IntersectionObserver, solo opacidad y transformación.
- Hero con scroll: solo en pantallas de 900 px o más y sin `prefers-reduced-motion`. En celular queda estático.
- Loops de fotos y reseñas: CSS puro con botón de pausa. Con movimiento reducido o sin JavaScript se convierten en una tira que se desplaza con el dedo o el mouse.

## Visor 3D
- `js/escena3d.js` es Three.js 0.187.0 empaquetado con esbuild (solo lo que usa la escena). Pesa unos 136 KB comprimidos y se pide recién al tocar "Ver el pabellón en 3D".
- Sin WebGL el botón no aparece. Con movimiento reducido el visor funciona, pero no hay animaciones propias: solo se mueve lo que mueva la persona.
- Para regenerarlo: `npm i three@0.187.0 esbuild` y `npx esbuild escena3d.js --bundle --minify --format=esm --target=es2020 --outfile=js/escena3d.js`.
- Three.js pasó la revisión de AgentAvow (Safe to connect, 88/100, 14/12/2026).
