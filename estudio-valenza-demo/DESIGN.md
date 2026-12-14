# DESIGN.md: Estudio Valenza (demo de portfolio)

## Lectura del encargo (Design Read)
Sitio de demostración para el portfolio de un desarrollador web, que simula la web de un estudio de arquitectura de la costa uruguaya. Público simulado: propietarios que quieren construir y fundaciones culturales. Lenguaje visual: mineral y editorial (hormigón, agua, piedra), con una pieza de movimiento por scroll.
Dials: **ENERGY 2 / RHYTHM 3 / MOTION 2**.
- ENERGY 2: tipografía grande y mucho aire, pero sin efectos ruidosos.
- RHYTHM 3: cada sección tiene una composición distinta (lista de datos, obras con tres encuadres, acordeones, bloque oscuro de reseñas).
- MOTION 2: el movimiento acompaña la lectura (hero con scroll, aparición suave, dos loops con pausa) y todo se apaga con `prefers-reduced-motion`.

## Decisiones y su razón (una línea cada una)
| Decisión | Razón |
|---|---|
| Fondo hormigón claro `#E7E9E5` y superficie `#F2F3F0` | Es el color de la materia que vende el estudio, y deja que las fotos oscuras resalten. |
| Tinta basalto `#16242A` | Un negro con tinte de la piedra de las fotos; contraste 13,0:1 sobre el fondo. |
| Acento ámbar `#E3A64B`, solo en botones y barra de progreso | Es la luz cálida de las ventanas en las fotos nocturnas; un único acento marca la acción principal. |
| Azul agua `#1F5F68` para enlaces y números | Viene del estanque de las fotos; distingue enlaces del texto, contraste 5,9:1 sobre el fondo. |
| Marcellus para titulares | Está inspirada en inscripciones romanas en piedra, y el estudio graba señalética en piedra. Reemplazó a Instrument Serif, que Impeccable marcó como sobreusada. |
| Hanken Grotesk para texto | Grotesca neutra y legible en pantallas chicas; deja el protagonismo a los titulares. |
| Tipografías alojadas en el sitio | Evita pedir recursos a Google, mejora la carga y simplifica la privacidad. |
| Esquinas de 2 px | Coincide con los cantos rectos del hormigón; sin cápsulas ni botones redondos. |
| Sin sombras, brillos ni degradés | La jerarquía se resuelve con filetes finos y espacio; así nada compite con las fotos. |
| Obras en tres composiciones distintas | Cada obra tiene un encuadre y un peso diferente, porque no valen lo mismo; evita tres tarjetas iguales. |
| Hero con panel que se desliza | Muestra la foto grande sin quitar el texto del primer plano; solo transform, por rendimiento. |
| Hero estático en celular | Cuida batería y fluidez en dispositivos modestos. |
| Servicios y preguntas en desplegables | El contenido es largo y se consulta por partes. |
| Bloque oscuro solo para reseñas | Rompe el ritmo una vez y da énfasis a la prueba social. |
| Tema claro fijo, sin modo oscuro | La marca es papel y piedra; el modo oscuro duplicaría el trabajo de fotos y contraste sin una razón del negocio. |
| Loops con botón de pausa | El movimiento automático dura más de 5 segundos y debe poder detenerse. |
| 3D en un diálogo, cargado al tocar un botón | Es una pieza opcional de 136 KB; no debe pesar en la carga inicial. |
| Sin íconos ni ilustraciones decorativas | No hay ícono que explique mejor que el texto; las fotos hacen el trabajo visual. |

## Tokens
Color: `--paper #E7E9E5`, `--hueso #F2F3F0`, `--ink #16242A`, `--ink-2 #1E3138`, `--muted #455559`, `--agua #1F5F68`, `--amber #E3A64B`, `--line #C5CCC8`, `--line-strong #6A7A7E`.
Tipografía: Marcellus 400 (titulares), Hanken Grotesk variable (texto, 17 px / 1.6).
Espaciado: márgenes laterales `clamp(20px, 5vw, 56px)`, secciones de 4 a 8 rem.
Radio: 2 px. Foco: contorno de 3 px en azul agua (ámbar sobre fondo oscuro).
Movimiento: curva `cubic-bezier(.23,1,.32,1)`, 150 ms en controles, 700 ms en la aparición de secciones, 650 ms en el cambio de vista 3D.

## Marcado como provisorio (R-23)
El nombre "Estudio Valenza", el monograma V del favicon y la imagen para compartir son inventados para la demo. Hay que reemplazarlos por la identidad real del cliente.
