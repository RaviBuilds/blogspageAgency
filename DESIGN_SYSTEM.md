# Design System: Warm Gallery Studio

Visual-only redesign. Copy, routes, anchors, JSON-LD and behavior are unchanged. Tokens live in `src/app/globals.css`, fonts in `src/app/layout.tsx`, shared motion in `src/lib/motion.ts`.

## Color tokens

| Role | Hex | CSS variable | Tailwind |
| --- | --- | --- | --- |
| Paper (page) | `#F5F2EB` | `--paper`, `--background` | `bg-paper`, `bg-background` |
| Stone (band) | `#EAE5DA` | `--stone`, `--secondary`, `--muted` | `bg-stone` |
| Linen (card) | `#FCFBF8` | `--linen`, `--card` | `bg-linen`, `bg-card` |
| Ink | `#111110` | `--ink`, `--foreground` | `text-ink`, `text-foreground` |
| Ink 2 | `#3F3D39` | `--ink-2` | `text-ink-2` |
| Muted | `#66625B` | `--muted-ink`, `--muted-foreground` | `text-muted-foreground` |
| Dark canvas | `#0F1011` | `--surface-dark`, `.dark --background` | `bg-surface-dark` |
| Dark raised | `#18191B` | `--surface-dark-raised`, `.dark --card` | `bg-surface-dark-raised` |
| Dark text | `#F3EFE6` | `.dark --foreground` | |
| Dark muted | `#A39E93` | `.dark --muted-foreground` | |
| Accent vermilion | `#C94A29` | `--vermilion`, `--primary`, `--ring` | `bg-vermilion` |
| Accent hover | `#A83B1F` | `--vermilion-hover` | `bg-vermilion-hover` |
| Status sage | `#2F5D50` | `--sage`, `--success` | `bg-sage` |
| Hairline light | `rgba(17,17,16,.12)` | `--border`, `--hairline` | `border-border` |
| Hairline dark | `rgba(243,239,230,.14)` | `.dark --border` | `border-border` |

Rules:

- Accent covers under 5% of the viewport. Sage is only for live-status dots and success ticks.
- Legacy names `--accent-blue`, `--accent-cyan`, `--accent-violet` are kept so old components resolve. They now map to vermilion and ink neutrals. Do not use them in new work.
- `.text-gradient` is kept for legacy consumers and renders a flat fill.
- `.dark` scopes dark islands. `.dark .hero-island` pins the homepage hero to the dark canvas palette, unlayered so it outranks the layered base rules.

## Contrast rules (WCAG 2.2 AA, computed from the hex values above)

| Pair | Ratio | Use |
| --- | --- | --- |
| Ink, Ink 2 on paper, stone, linen | 8.6 to 18.3 | All text |
| Muted on paper, stone, linen | 4.83 to 5.86 | All text, never with opacity |
| Alabaster on `#0F1011`, `#18191B` | 15.3 to 16.6 | All text |
| Dark muted on `#0F1011`, `#18191B` | 6.59 to 7.14 | All text |
| Vermilion on paper, stone, `#0F1011`, `#18191B` | 3.72 to 4.18 | Large text (24px+), icons, rules, fills only |
| Vermilion hover `#A83B1F` on paper, stone, linen | 5.05 to 6.13 | Small text on light surfaces |
| White or linen on vermilion button | 4.51 to 4.67 | Button labels |

- `text-primary` resolves to `--primary-text`: `#A83B1F` on light surfaces, alabaster inside `.dark`, and back to `#A83B1F` inside `.dark .gym-paper`. Never set small text to raw `text-vermilion`.
- Text opacity floor: `text-foreground/60` (4.58:1 or better on every surface). `text-muted-foreground` takes no opacity modifier.
- Minimum sizes: 12px for mono tags and labels, 16px for body copy. Interactive targets are at least 44px (`min-h-11`).

## Typography

| Use | Font | Variable |
| --- | --- | --- |
| Display, headings | Instrument Serif 400 + italic | `--font-display` (`font-display`) |
| Body, UI | Plus Jakarta Sans 400/500/600/700 | `--font-sans` (`font-sans`) |
| Index, labels, code | IBM Plex Mono 400/500 | `--font-mono` (`font-mono`) |

next/font exposes `--font-display-next`, `--font-sans-next`, `--font-mono-next`. The `@theme inline` block maps them to the Tailwind names.

- H1: `clamp(3.25rem, 6.2vw, 6.25rem)`, tracking `-0.035em`, line-height `0.98`, `text-wrap: balance`. Class `.display-xl`.
- H2: `clamp(2.25rem, 4vw, 3.75rem)`, tracking `-0.03em`, line-height `1.05`. Class `.display-lg`.
- Body: 16 to 18px, line-height 1.62, max 60ch. Class `.body-copy`.
- `.serif-em`: serif italic emphasis inside a heading. Inherits color. Never a different hue.
- `.mono-index`: uppercase mono label, for example `01 / Services`.
- `.tabular`: tabular numerals for metrics.

## Shape and surface

- Radius 2 to 6px for frames and inputs (`rounded-sm`, `rounded-md`). Pills only for primary CTAs and tags.
- Hairlines carry structure. No `shadow-md` or `shadow-lg` on light surfaces. No glass, blur, orbs or gradients.
- `.film-grain`: static 4% SVG noise overlay (5% on dark). Children that must sit above need `relative z-[2]`.

## Motion

- Easing `[0.22, 1, 0.36, 1]` (`EASE_STUDIO`, CSS `--ease-out`). Durations: 0.25, 0.5, 0.8 seconds, hairline draw 0.7.
- Shared exports in `src/lib/motion.ts`: `EASE_STUDIO`, `DURATION`, `TWEEN_STUDIO`, `VIEWPORT_ONCE`, `revealVariants()`, `hairlineVariants`. Earlier exports (`SPRING`, `EASE`, stagger and rise tiers) are unchanged.
- CSS utilities: `.hairline-draw` (+ `.is-drawn`), `.hairline-draw-hover`, `.link-draw` (underline draw), `.btn-roll` with `.btn-roll-label[data-label]` and `.btn-roll-arrow` (label roll and arrow slide), `.focus-ring`.
- `prefers-reduced-motion`: CSS transitions are removed in a single media query. `MotionProvider` (`src/components/providers/motion-provider.tsx`, mounted in `src/app/layout.tsx`) wraps the app in `MotionConfig reducedMotion="user"`, which drops transform and layout animation site-wide. Components with sequenced reveals also call `useReducedMotion()` and render the settled state.
- Animate only `transform`, `opacity`, `scaleX` and `pathLength`. No looping ambient motion. The only loops are functional loading indicators (chat typing dots, form cursor), and they stop under reduced motion.

## Component map

| Component | File | Notes |
| --- | --- | --- |
| Masthead | `src/components/layout/navbar.tsx` | Full width paper bar, hairline appears after 8px scroll, hides on scroll down, underline-draw links, rolling "Start a Project" button, mobile drawer with serif links, 44px targets. |
| Footer | `src/components/layout/footer.tsx` | Dark island. Brand, three numbered link columns, bottom bar with colophon, edge-to-edge SVG `BLOGSPAGE AI` wordmark. |
| Industry index | `src/components/home/bento-grid.tsx` | Below lg the first tap on a row opens its detail inline under the row and a second tap or the panel link navigates. From lg the detail shows in the sticky stage. |
| Chat widget | `src/components/chat-widget.tsx` | Obsidian drawer and square trigger. Same `useChat` flow, `open-ai-chat` event, lead capture indicator. |

## Anti-AI blacklist

Do not ship:

- Em dashes in new prose, and the "not X, it's Y" pattern.
- Purple, blue or cyan gradients, glowing orbs, mesh backgrounds, glassmorphism, backdrop blur.
- Blue accent words in headings. Emphasis is serif italic in the same color.
- Wireframe or fake dashboard mockups as imagery.
- Pill-everything, big soft shadows, identical three-card icon grids, emoji bullets.
- Gradient text, sparkle icons as decoration, bouncing or looping ambient animation.
- Generic phrases: "unleash", "elevate", "seamless", "cutting-edge", "game-changing".
