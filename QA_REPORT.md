# QA Report: Warm Gallery Studio redesign (static only)

Branch `redesign/agency-craft`. The sandbox had no npm registry, so nothing below was built, linted, type-checked, tested or viewed in a browser. Every result is from static analysis (TypeScript `transpileModule`, regex and AST scripts, grep, and a WCAG contrast calculation). No visual score is claimed as verified.

## Checks run

| # | Check | Method | Result |
| --- | --- | --- | --- |
| 1 | Syntax of all `src/**/*.ts(x)` (208 files) | `ts.transpileModule`, syntactic diagnostics | 0 errors |
| 2 | Relative and `@/` imports in the 123 files changed since `bentoc` | Script resolves each specifier to a file | 0 unresolved |
| 3 | Named imports exist as exports in the target module | Regex over `export` forms | 0 missing |
| 4 | Unused imports and top-level declarations (changed files) | TypeScript AST | 1 fixed (`ArrowRight` in `gym/sections-offer.tsx`). 1 left: `EXIT_DURATION_MS` in `ui/preloader.tsx`, a pre-existing constant referenced only by a comment. `next/core-web-vitals` does not enable `no-unused-vars`, so lint should not fail on it. |
| 5 | `next/image` usage | Regex over every `<Image>` | All have `width`+`height` or `fill` with `sizes` (`StudioFrame` passes both through a spread) |
| 6 | Asset paths exist | Every `/images/studio-redesign/*` and `public/*.jpg|png|svg` string in `src` | 0 missing |
| 7 | SVG with `next/image` | Read `next.config.ts` | `dangerouslyAllowSVG: false`, so Next auto-serves local `.svg` unoptimized. Only remote host is `cdn.sanity.io` (blog images). No remote SVG. |
| 8 | `'use client'` needs | Regex for hooks, handlers and framer-motion in files without the directive | 0 hits. No server component passes an inline function prop. |
| 9 | Contrast, locked palette | `node` script, WCAG 2.x relative luminance | See table below. 4 pairs fail for small text and were fixed by rule. |
| 10 | Low-opacity text | grep `text-*/NN` | Raised every `text-foreground/<60` to `/60` and removed opacity from `text-muted-foreground/NN`. Left `text-foreground/25` on a decorative 5rem quote glyph (`aria-hidden`) and `opacity-30/40` on dimmed (disabled-style) states. |
| 11 | Text under 12px | grep arbitrary sizes | Raised all `text-[8..11px]` and `text-[0.5..0.69rem]` to `text-xs` in app, home, layout, ui, blogs, chat, services sections and gym sections. Not changed: sub-12px text inside decorative product mockups (`gym/visuals.tsx`, `gym/annotated-website.tsx`, `gym/concept-artefacts.tsx`, `gym/discovery-journey.tsx`, `gym/member-tools-demo.tsx`, `gym/channels-diagram.tsx`, `services/*/visuals/*`). They are `aria-hidden` illustrations of phone and dashboard UIs. |
| 12 | Reduced motion | grep framer-motion files | 9 files lacked `useReducedMotion`. Added site-wide `MotionConfig reducedMotion="user"` (`src/components/providers/motion-provider.tsx`, mounted in `src/app/layout.tsx`). Added `motion-reduce:animate-none` to the chat typing dots and the form cursor. |
| 13 | Animated properties | grep `animate=` for width, height, top, left | Mobile nav drawer changed from height to opacity+y. Remaining height animations are 3 disclosure panels in `solutions/dental-*` (pre-existing accordion pattern, not restyled). |
| 14 | Easing | grep `ease:` | 13 files switched from `EASE` or a local `[0.16,1,0.3,1]` to `EASE_STUDIO`. Remaining non-studio: preloader and custom-cursor springs (pre-existing, boot behavior preserved), `request-path.tsx` linear progress line. |
| 15 | Looping ambient motion | grep `Infinity`, `animate-*` | Removed the 9s float loop in `web-design/visuals/hero-composition.tsx`. Remaining loops are functional (chat typing, form cursor, gym typing dots) and stop under reduced motion. |
| 16 | Mobile overflow at 390px (by reading) | grep fixed widths, `100vw`, `nowrap`, `min-w`, negative margins, ghost numerals | No fixed width above 390 outside scroll containers. Chat panel uses `max-w-[calc(100vw-3rem)]`. Dental compare table (`min-w-[900px]`) sits inside `overflow-x-auto`. Ghost numerals and the footer wordmark sit in `overflow-hidden` parents. Footer wordmark is an SVG `w-full`. `xl:-mr-*` offsets apply from 1280px only. |
| 17 | Tap targets (by reading) | nav, hero rail, pillar tabs, pagination, buttons | All 44px or more (`min-h-11`, `min-h-14`, `h-11`). Fixed: `CopyButton` `min-h-8` to `min-h-11`. |
| 18 | Industry stage on mobile | Code change | Stage was `hidden` below md, so the selected-industry detail was lost on phones. Now the detail renders inline under the active row below lg (first tap opens it, second tap or the panel link navigates). Desktop keeps the sticky stage. |
| 19 | Studio Dossier below lg | Reviewed | Left hidden below lg on purpose. It is `aria-hidden` and repeats text that every phase chapter already shows in full (`description`, `see`, `outcome`). No content is lost. |
| 20 | Blacklist grep over `src` | `rounded-2xl/3xl`, `shadow-md/lg/xl`, `backdrop-blur`, `bg-gradient`, `text-blue-`, `bg-blue-`, `#4353C9`, `#0B0E14`, `#F7F8FA`, `req 7490` | 0 code hits (`#4353C9` appears only in a CSS comment explaining a retired colour). |
| 21 | Blacklist: gradients and hues | `linear-gradient`, `radial-gradient`, `indigo`, `violet`, `cyan` | Removed the indigo radial in `app/og/route.tsx`, the blurred glow orb in `ui/preloader.tsx`, and the dead `gradient` and `accent` (indigo, sky, violet RGB) fields in `lib/featured-work-data.ts`. What remains: hairline-grid backgrounds in 5 service sections (neutral 1px lines with a radial mask), the `globals.css` hairline utilities, and legacy token names `--accent-violet/cyan/blue` that already resolve to vermilion and ink. |
| 22 | Sparkles icon | grep | Replaced in `chat-widget.tsx` (header and trigger) with `MessageCircle`. Remaining uses are content icons in `solutions/dental-*` and `solution-template.tsx` (feature and badge icons), not heading decoration. |
| 23 | Dead code | Import graph | Deleted `hero-system/{index,module-card,telemetry,trace-layer,use-system-engine}.tsx|ts` and `hero-system.module.css` (no importers). Kept `engine.ts` and `topology.ts` (imported by `tests/unit/hero-system-*.spec.ts`). `HeroSystemVisual` is not rendered anywhere. |
| 24 | Asset manifest equals disk | `ls` vs table | Deleted unused `pixl-ai-presentation.svg`. 15 SVGs on disk, 15 rows. Three rows now say "not referenced yet": `hero-stage-backdrop.svg`, `header-services.svg`, `header-process.svg` (earlier text claimed they were used). |
| 25 | Em dashes in new prose | grep `DESIGN_SYSTEM.md`, `ASSET_MANIFEST.md`, this file | 0. Four em dashes show in the diff of `src`, all inside pre-existing user-facing copy or comments (contact copy, a comment in `globals.css`). Copy is out of scope, so they stay. |

### Contrast results (`node` script, WCAG relative luminance)

| Pair | Ratio | Verdict |
| --- | --- | --- |
| ink on paper, stone, linen | 16.90, 15.04, 18.26 | AAA |
| ink-2 on paper, stone, linen | 9.69, 8.63, 10.47 | AAA |
| muted on paper, stone, linen | 5.42, 4.83, 5.86 | AA |
| alabaster on `#0F1011`, `#18191B` | 16.60, 15.33 | AAA |
| dark muted on `#0F1011`, `#18191B` | 7.14, 6.59 | AAA / AA |
| vermilion on paper, stone, linen | 4.18, 3.72, 4.51 | Fails small text on paper and stone |
| vermilion on `#0F1011`, `#18191B` | 4.08, 3.77 | Fails small text |
| vermilion hover on paper, stone, linen | 5.67, 5.05, 6.13 | AA |
| vermilion hover on `#0F1011`, `#18191B` | 3.00, 2.77 | Fails (hover marker only, never small text) |
| white on vermilion button, white on hover | 4.67, 6.34 | AA |
| `text-foreground/60` on paper, stone, linen | 4.77, 4.58, 4.89 | AA (floor used) |
| `text-foreground/50` on paper | 3.46 | Fails small text, raised |
| alabaster/50, /60 on dark | 4.79, 6.43 | AA |
| muted at any opacity below 100 on paper | 1.76 to 3.24 | Fails, opacity removed |

Fix for vermilion on light and dark: the instruction was to use ink for small accent text. I used the locked hover tone `#A83B1F` instead on light surfaces (5.05 to 6.13, AA at every size, still reads as the accent), and alabaster on dark surfaces. It is one rule: `text-primary` now reads `--primary-text` (`src/app/globals.css`). Vermilion stays for fills, rules, icons and text of 24px or more. If you prefer ink, change `--primary-text` on `:root` to `#111110`.

## Creative Director gate (static evidence only)

The six gate criteria were not in the task files, so these six are my assumption. Grades are from reading code and are not visual verification.

| Criterion | Static evidence | Status |
| --- | --- | --- |
| 1. Typographic voice: serif display with serif italic emphasis, mono labels | `.display-xl/.display-lg`, `.serif-em`, `.mono-index`, fonts wired in `layout.tsx` | Evidence present, unverified visually |
| 2. Palette discipline: warm neutrals, vermilion under 5% | Token sweep, blacklist greps, contrast rule, sage only for dots | Evidence present, unverified visually |
| 3. No AI tropes: no gradients, glass, blur, glow orbs, sparkle headings, fake dashboards | Greps in rows 20 to 22. Hairline grids and phone mockups in `gym/*` remain. | Mostly present, mockups are a risk |
| 4. Purposeful, accessible motion | `MotionConfig`, `EASE_STUDIO`, transform and opacity only, one ambient loop removed | Evidence present, unverified visually |
| 5. Real work as imagery: client screenshots in frames, SVG plates where no photo exists | `StudioFrame`, `PlinthFrame`, `ASSET_MANIFEST.md`. Plates are hand-drawn SVG fallbacks, not photography. | Partly met (fallbacks) |
| 6. Responsive and usable: 390px layout, 44px targets, contrast | Rows 16 to 19, 9 to 11 | Evidence present, unverified visually |

## NOT RUN

Run these from the repo root on a machine with network access.

```bash
npm install
npx tsc --noEmit
npm run lint
npm test
npm run build
npx playwright install chromium
```

Playwright screenshots (there is no `/process` route; process content lives at `/#process` and on `/services`). Capture each at 1440x900 and 390x844:

```bash
npm run dev   # then, in another shell, for each width/route:
npx playwright screenshot --viewport-size=1440,900 --full-page http://localhost:3000/ shots/home-1440.png
npx playwright screenshot --viewport-size=390,844  --full-page http://localhost:3000/ shots/home-390.png
# repeat for /services /solutions /blogs /about /contact and /#process
```

Also open the Sentry drawer (the chat widget trigger, bottom right) at both sizes and screenshot it. Also run an axe or Lighthouse accessibility pass, and check the contrast of `text-primary` in the gym solution page (`/solutions/gym`), which mixes dark and `.gym-paper` sections.

| Not run | Why |
| --- | --- |
| `tsc` type check | No `node_modules`. Syntax and import and export checks stand in, but type errors (prop types, `ReturnType<typeof getIndustryStory>` in `bento-grid.tsx`) are unchecked. |
| ESLint | `eslint-config-next` not installed. |
| Vitest | Not installed. Deleted files are not imported by tests (grep), and `featured-work-data` fields removed (`gradient`, `accent`) are not referenced in `tests/`. |
| `next build` | Not installed, also runs `scripts/gen-route-lastmod.mjs`. |
| Visual and responsive checks | No browser against the app. |

## Visual risks to eyeball first

1. `/` hero at 1440x900 and 390x844: headline wrap, journey rail, the three frames re-layering.
2. `/#solutions` at 390: the new inline industry panel under the active row, the ghost numeral clipping, and tap-once-then-navigate behavior.
3. `.dark .hero-island` pinning (selector needs `hero-island` inside `.dark`, as in `page.tsx`).
4. Orbit label collisions in the brand pillars (`brand-story-visuals.tsx`).
5. Raising mono labels from 11px to 12px may wrap tight rows (hero rail, process register, gym rails).
6. `text-primary` now renders alabaster inside `.dark`: check dark service sections and gym page for lost accent and that nothing on a light card inside a dark parent turned invisible.
7. Hero headline at 48px minimum on 390 wide: `cta-section` and `manifesto` long words.
8. `/solutions/dental*`: pre-existing component structure with token sweep only, so layout is the least redesigned.
