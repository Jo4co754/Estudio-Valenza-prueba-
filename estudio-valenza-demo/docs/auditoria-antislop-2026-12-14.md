# Auditoría antislop (modo DESPUÉS) y revisión con Impeccable, ui-review y ux-check
Sitio: Estudio Valenza (demo). Fecha: 14/12/2026. Herramientas: antislop, Impeccable (detector), ui-review, ux-check, humanize-writing, Lighthouse y pruebas en Chromium.
Lo que no se pudo: UXKIN (la cuenta necesita un plan), pruebas en un celular real, Safari y Firefox, y lector de pantalla.

## Alta prioridad (Hard Gate)
| # | Regla | Hallazgo | Estado |
|---|---|---|---|
| 1 | R-17, R-18, R-38 | Cifras, precios, reseñas y nombres inventados | Aceptado por la persona: es una demo de portfolio. Está rotulado en la barra superior, en la sección de reseñas, en el pie y en los términos. En un cliente real, se reemplaza todo. |
| 2 | R-36 | Promesas del negocio ficticio ("respondemos en dos días", "primera reunión sin costo") | Aceptado como parte de la demo, con el mismo rotulado. |
| 3 | R-23 | Monograma V del favicon y wordmark creados sin pedirlos | Marcado como provisorio en DESIGN.md. Pendiente de confirmación. |
| 4 | R-37 | Sin dirección de diseño ni dials declarados | Corregido: DESIGN.md con lectura, dials y razones. |
| 5 | R-39 | `select` y `label` sin cursor de mano; botón enviar sin estado deshabilitado | Corregido. |
| 6 | R-02 | Rayas largas en los textos | No hay. |
| 7 | R-40 | Imágenes con dimensiones, hero sin lazy y con fetchpriority, sin scripts de terceros | Cumple. Lighthouse móvil 100 (medido). |

## Media prioridad (Purpose-Gate)
| # | Regla | Hallazgo | Estado |
|---|---|---|---|
| 8 | R-06 | Instrument Serif marcada como sobreusada por Impeccable | Corregido: Marcellus, con razón de marca. |
| 9 | R-14 | Tarjetas de reseñas del mismo tamaño | Se mantiene: es un carrusel y la uniformidad hace el ritmo del loop. Razón escrita. |
| 10 | R-19 | Aparición suave en cada sección | Se mantiene: es requisito del paquete. Una sola técnica (opacidad y desplazamiento), sin flotado ni rebote. |
| 11 | R-21 | Sin modo oscuro | Se mantiene con la razón escrita en DESIGN.md. |

## Baja prioridad (Quality Locks)
| # | Fuente | Hallazgo | Estado |
|---|---|---|---|
| 12 | Impeccable | Interlineado 1,25 en las reseñas | Corregido (1,45). |
| 13 | Impeccable | "Contraste 1:1 en hover" | Real, en el enlace "Saltar al contenido" (letra oscura sobre fondo oscuro al pasar el mouse). Corregido. Además se cambió el subrayado del menú, que estaba hecho con un fondo. |
| 14 | Impeccable | "Cramped padding" en acordeones, loops y contacto (5 avisos) | Falsos positivos: el espacio existe dentro de cada fila. Verificado en capturas. |
| 15 | ux-check | Sin JavaScript el formulario enviaba a una dirección de ejemplo | Corregido: aviso con el correo. |
| 16 | emil-design-eng | Hovers también en pantallas táctiles; reduced-motion apagaba todas las transiciones | Corregido: hover solo con mouse, y solo se apagan las animaciones. |
| 17 | humanize-writing | Frase de relleno en una reseña ("se nota que son pocos...") | Quitada. El resto del texto no tuvo hallazgos. |

## Pendiente para un cliente real
WhatsApp, mapa, datos, fotos reales, logo propio, revisión legal y prueba en dispositivos.
