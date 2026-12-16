# Antislop audit (AFTER mode) and review with Impeccable, ui-review and ux-check
Site: Estudio Valenza (demo). Date: 14/12/2026. Tools: antislop, Impeccable (detector), ui-review, ux-check, humanize-writing, Lighthouse and tests in Chromium.
What could not be done: UXKIN (the account needs a paid plan), tests on a real phone, Safari and Firefox, and a screen reader.

## High priority (Hard Gate)
| # | Rule | Finding | Status |
|---|---|---|---|
| 1 | R-17, R-18, R-38 | Invented figures, prices, reviews and names | Accepted by the owner: it is a portfolio demo. It is labeled in the top bar, in the reviews section, in the footer and in the terms. For a real client, everything is replaced. |
| 2 | R-36 | Promises of the fictitious business ("respondemos en dos días", i.e. "we reply within two days"; "primera reunión sin costo", i.e. "first meeting at no cost") | Accepted as part of the demo, with the same labeling. |
| 3 | R-23 | V monogram of the favicon and wordmark created without being requested | Marked as provisional in DESIGN.md. Pending confirmation. |
| 4 | R-37 | No design direction or declared dials | Fixed: DESIGN.md with design read, dials and rationale. |
| 5 | R-39 | `select` and `label` without a hand cursor; submit button without a disabled state | Fixed. |
| 6 | R-02 | Em dashes in the text | None found. |
| 7 | R-40 | Images with dimensions, hero without lazy loading and with fetchpriority, no third-party scripts | Compliant. Lighthouse mobile 100 (measured). |

## Medium priority (Purpose-Gate)
| # | Rule | Finding | Status |
|---|---|---|---|
| 8 | R-06 | Instrument Serif flagged as overused by Impeccable | Fixed: Marcellus, with a brand rationale. |
| 9 | R-14 | Review cards of the same size | Kept: it is a carousel and the uniformity sets the rhythm of the loop. Rationale written down. |
| 10 | R-19 | Soft reveal on every section | Kept: it is a requirement of the package. A single technique (opacity and translation), with no floating or bounce. |
| 11 | R-21 | No dark mode | Kept, with the rationale written in DESIGN.md. |

## Low priority (Quality Locks)
| # | Source | Finding | Status |
|---|---|---|---|
| 12 | Impeccable | Line height of 1.25 in the reviews | Fixed (1.45). |
| 13 | Impeccable | "1:1 contrast on hover" | Real, on the "Saltar al contenido" ("Skip to content") link (dark text on a dark background on mouse hover). Fixed. The menu underline was also changed, since it was built with a background. |
| 14 | Impeccable | "Cramped padding" in accordions, loops and contact (5 warnings) | False positives: the spacing exists inside each row. Verified in screenshots. |
| 15 | ux-check | Without JavaScript the form submitted to an example address | Fixed: notice with the email address. |
| 16 | emil-design-eng | Hovers also on touch screens; reduced-motion switched off all transitions | Fixed: hover only with a mouse, and only animations are switched off. |
| 17 | humanize-writing | Filler sentence in a review ("se nota que son pocos...", i.e. "you can tell there are only a few of us...") | Removed. The rest of the text had no findings. |

## Pending for a real client
WhatsApp, map, data, real photos, own logo, legal review and testing on devices.
