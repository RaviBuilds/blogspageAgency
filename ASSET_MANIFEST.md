# Asset Manifest: studio-redesign

Outbound image sourcing was blocked in the build sandbox (no network: no downloads, no AI image generation). Every file below is therefore a hand-authored SVG fallback, not a photograph or crop. Palette is locked to the Warm Gallery Studio tokens (paper, stone, linen, ink, dark, alabaster, vermilion under 5%, sage for live dots only). All SVGs have an explicit `viewBox`, no external references, no gradients, and `aria-hidden="true"`. Any text inside them is decorative and uses generic system font stacks. Headline copy that must be crawlable lives in HTML, never in these images.

All files live in `public/images/studio-redesign/` and are served at `/images/studio-redesign/<name>.svg`.

## Files

| Path | Type | Used by | Aspect | Dimensions |
| --- | --- | --- | --- | --- |
| `public/images/studio-redesign/hero-stage-backdrop.svg` | SVG fallback | `src/components/home/hero.tsx` (stage layer behind the hero island, decorative) | 16:9 | 1600x900 |
| `public/images/studio-redesign/pathway-start.svg` | SVG fallback | `src/components/home/audience-pathways.tsx` and `growth-pathways.tsx` (START card mark) | 1:1 | 160x160 |
| `public/images/studio-redesign/pathway-improve.svg` | SVG fallback | `src/components/home/audience-pathways.tsx` and `growth-pathways.tsx` (IMPROVE card mark) | 1:1 | 160x160 |
| `public/images/studio-redesign/pathway-expand.svg` | SVG fallback | `src/components/home/audience-pathways.tsx` and `growth-pathways.tsx` (EXPAND card mark) | 1:1 | 160x160 |
| `public/images/studio-redesign/starting-from-zero-storefront.svg` | SVG fallback | `src/components/home/digital-presence-story.tsx` (starting from zero scene, with source tags) | 4:3 | 1200x900 |
| `public/images/studio-redesign/digital-office-dental-clinic.svg` | SVG fallback | `src/components/home/digital-presence-story.tsx` (digital office panel 1) and `src/components/home/industry-visual.tsx` | 4:3 | 800x600 |
| `public/images/studio-redesign/digital-office-gym.svg` | SVG fallback | `src/components/home/digital-presence-story.tsx` (digital office panel 2) and `src/components/home/industry-visual.tsx` | 4:3 | 800x600 |
| `public/images/studio-redesign/digital-office-school.svg` | SVG fallback | `src/components/home/digital-presence-story.tsx` (digital office panel 3) and `src/components/home/industry-visual.tsx` | 4:3 | 800x600 |
| `public/images/studio-redesign/digital-office-professional-office.svg` | SVG fallback | `src/components/home/digital-presence-story.tsx` (digital office panel 4) and `src/components/home/industry-visual.tsx` | 4:3 | 800x600 |
| `public/images/studio-redesign/digital-office-diptych.svg` | SVG fallback | `src/components/home/brand-story.tsx` (physical architecture vs digital craft) | 2:1 | 1600x800 |
| `public/images/studio-redesign/header-services.svg` | SVG fallback | `/services` route header, `src/app/(site)/services/**` | 5:2 | 1600x640 |
| `public/images/studio-redesign/header-solutions.svg` | SVG fallback | `/solutions` route header, `src/app/(site)/solutions/page.tsx` | 5:2 | 1600x640 |
| `public/images/studio-redesign/header-process.svg` | SVG fallback | Process section header: `src/components/home/process-timeline.tsx` and the process block on `/services` | 5:2 | 1600x640 |
| `public/images/studio-redesign/header-about.svg` | SVG fallback | `/about` route header, `src/app/(site)/about/**` | 5:2 | 1600x640 |
| `public/images/studio-redesign/header-blogs.svg` | SVG fallback | `/blogs` route header, `src/app/(site)/blogs/**` | 5:2 | 1600x640 |
| `public/images/studio-redesign/pixl-ai-presentation.svg` | SVG fallback | `src/components/home/featured-work.tsx` (pixl AI before/after case; real screenshot is `public/phixlAI.jpg` at 1264x936) | 4:3 | 1200x900 |

## Real screenshots (existing, not in this folder)

Client screenshots in `public/` are presented with the `StudioFrame`, `PlinthFrame` and `BrowserChrome` components in `src/components/ui/studio-frame.tsx`. Intrinsic sizes: `ArogyaDiet.jpg` 1266x862, `ArogyaDiet2.jpg` 1263x935, `Neodent.jpg` 1261x834, `NextInn.jpg` 1263x923, `TelanganaENotary.jpg` 1264x768, `movieDB.jpg` 1266x922, `phixlAI.jpg` 1264x936. Pass `width` and `height` from this list, or use `fill` with a `ratio` prop.

## Swap instructions

1. Export a `.webp` (preferred) or `.jpg` at the same aspect ratio and at least the listed dimensions (2x for hero and headers).
2. Save it beside the SVG with the same base name, for example `header-services.webp`.
3. In the consuming component, change the `src` extension. Keep the same `width`/`height` (or `ratio`) so layout does not shift. Use `next/image` with `sizes`, and mark the hero backdrop and route headers `priority`.
4. Keep `alt=""` for decorative art and real alt text for images that carry meaning.
5. Delete the SVG once nothing references it, and update the table above so it lists exactly the files that exist.
