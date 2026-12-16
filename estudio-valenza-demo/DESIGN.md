# DESIGN.md: Estudio Valenza (portfolio demo)

## Design Read
Demo site for a web developer's portfolio, simulating the website of an architecture studio on the Uruguayan coast. Simulated audience: property owners who want to build, and cultural foundations. Visual language: mineral and editorial (concrete, water, stone), with a single scroll-driven motion piece.
Dials: **ENERGY 2 / RHYTHM 3 / MOTION 2**.
- ENERGY 2: large typography and plenty of air, but no noisy effects.
- RHYTHM 3: every section has a different composition (data list, projects with three framings, accordions, dark block of reviews).
- MOTION 2: motion supports reading (scroll-driven hero, soft reveal, two loops with a pause button) and everything is switched off under `prefers-reduced-motion`.

## Decisions and Their Rationale (one line each)
| Decision | Rationale |
|---|---|
| Light concrete background `#E7E9E5` and surface `#F2F3F0` | It is the color of the material the studio sells, and it lets the dark photos stand out. |
| Basalt ink `#16242A` | A black tinted like the stone in the photos; 13.0:1 contrast on the background. |
| Amber accent `#E3A64B`, only on buttons and the progress bar | It is the warm light of the windows in the night photos; a single accent marks the primary action. |
| Water blue `#1F5F68` for links and numbers | It comes from the pond in the photos; it tells links apart from body text, 5.9:1 contrast on the background. |
| Marcellus for headlines | It is inspired by Roman inscriptions in stone, and the studio engraves signage in stone. It replaced Instrument Serif, which Impeccable flagged as overused. |
| Hanken Grotesk for body text | A neutral grotesque that stays legible on small screens; it leaves the spotlight to the headlines. |
| Fonts self-hosted on the site | Avoids requesting resources from Google, improves loading and simplifies privacy. |
| 2 px corners | Matches the straight edges of concrete; no pills or round buttons. |
| No shadows, glows or gradients | Hierarchy is solved with fine rules and space, so nothing competes with the photos. |
| Projects in three different compositions | Each project has a different framing and weight, because they are not worth the same; avoids three identical cards. |
| Hero with a sliding panel | Shows the large photo without pushing the text to the background; transform only, for performance. |
| Static hero on mobile | Protects battery and smoothness on modest devices. |
| Services and questions in accordions | The content is long and is read in parts. |
| Dark block only for reviews | Breaks the rhythm once and gives emphasis to social proof. |
| Fixed light theme, no dark mode | The brand is paper and stone; dark mode would double the photo and contrast work with no business reason. |
| Loops with a pause button | The automatic motion lasts more than 5 seconds and must be stoppable. |
| 3D in a dialog, loaded when a button is tapped | It is an optional 136 KB piece; it must not weigh on the initial load. |
| No decorative icons or illustrations | No icon explains better than text; the photos do the visual work. |

## Tokens
Color: `--paper #E7E9E5`, `--hueso #F2F3F0`, `--ink #16242A`, `--ink-2 #1E3138`, `--muted #455559`, `--agua #1F5F68`, `--amber #E3A64B`, `--line #C5CCC8`, `--line-strong #6A7A7E`.
Typography: Marcellus 400 (headlines), Hanken Grotesk variable (body, 17 px / 1.6).
Spacing: side margins `clamp(20px, 5vw, 56px)`, sections of 4 to 8 rem.
Radius: 2 px. Focus: 3 px outline in water blue (amber on dark backgrounds).
Motion: curve `cubic-bezier(.23,1,.32,1)`, 150 ms on controls, 700 ms on section reveal, 650 ms on the 3D view change.

## Marked as Provisional (R-23)
The name "Estudio Valenza", the V monogram of the favicon and the social sharing image are invented for the demo. They must be replaced with the real client's identity.
