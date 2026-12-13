# Estudio Valenza (demo de portfolio)

Web estática en HTML, CSS y JavaScript, sin frameworks ni librerías. Todos los datos son ficticios.

## Qué hay adentro
- `index.html`, `css/styles.css`, `js/main.js`
- `privacidad.html`, `terminos.html`, `cookies.html`, `404.html`
- `img/` (WebP responsive, favicon, imagen para compartir), `fonts/` (tipografías alojadas en el propio sitio)
- `_headers` (seguridad y caché), `robots.txt`, `sitemap.xml`, `llms.txt`

## Probar en tu compu
Abrí la carpeta en VS Code y usá Live Server (Go Live). Para ver el scroll del hero, usá una ventana de más de 900 px de ancho.

## Publicar (Cloudflare Pages o Netlify)
1. Subí la carpeta a un repositorio privado de GitHub.
2. Cloudflare Pages: Create > Pages > Connect to Git. Build command vacío, directorio de salida vacío (raíz).
   Netlify: Add new site > Import an existing project. Publish directory: `.` (raíz).
3. Los dos leen `_headers` y `404.html` solos.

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
