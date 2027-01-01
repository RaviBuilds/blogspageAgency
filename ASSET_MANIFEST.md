# Studio Redesign Asset Manifest

## Delivery status

Every editorial media file is stored locally in `public/media/studio-redesign/` and served from the site's own origin. No surface loads stock media from a third-party CDN at runtime, and the earlier procedural `fallback-0*.png` posters have been removed.

- Source of truth for which file appears where: `src/lib/studio-media.ts`.
- Rebuild or verify the files: `node scripts/download-studio-media.mjs` (fetch missing or invalid), `--force` (re-fetch all), `--check` (validate only, offline). Video encoding needs `ffmpeg` on `PATH` or `FFMPEG_PATH`.
- Validation rules enforced by the script: photos are JPEG and larger than 25 KB; videos have an MP4 `ftyp` box and are between 25 KB and 4 MB; every video has a matching first-frame `.jpg` still.
- The previous Mixkit hero sources (`assets.mixkit.co`) returned HTTP 403 and are no longer referenced anywhere.

All stock is used only as editorial atmosphere. Client work (ArogyaDiet, Phixl AI, NeoDent, Telangana eNotary, NextInn, Best100Movies) appears only in the homepage portfolio showcase.

## Hero videos

Credit for every entry: **Pexels contributor, under the Pexels free license**. The linked Pexels page is the authority for the creator credit and license record.

Runtime component: `HeroStageShell` in `src/components/home/hero-stage.tsx`, route `/`. Each cell plays `autoPlay loop muted playsInline` over its own still. Each loop is the first 6 seconds of the source played forward and then reversed (12 s, no visible seam), H.264 at 25 fps without an audio track. Under `prefers-reduced-motion` only the still is shown.

| Local files | Source | Pexels rendition | Cell |
| --- | --- | --- | --- |
| `hero-ribbed-arcade.mp4` + `.jpg` | [Modern architecture, Pexels 7076540](https://www.pexels.com/video/modern-architecture-7076540/) | `7076540-hd_720_1280_24fps.mp4` → 540 px wide | Upper 1 (portrait) |
| `hero-amber-glass.mp4` + `.jpg` | [Shadows on the wall, Pexels 7066733](https://www.pexels.com/video/video-of-a-shadows-on-the-wall-7066733/) | `7066733-hd_720_1280_24fps.mp4` → 540 px wide | Upper 2 (portrait) |
| `hero-stone-wall.mp4` + `.jpg` | [A cement wall, Pexels 9245557](https://www.pexels.com/video/a-cement-wall-9245557/) | `9245557-sd_506_960_25fps.mp4` → 540 px wide | Upper 3 (portrait) |
| `hero-window-light.mp4` + `.jpg` | [Window sunlight on wall, Pexels 5712539](https://www.pexels.com/video/window-sunlight-on-wall-5712539/) | `5712539-sd_540_960_25fps.mp4` → 540 px wide | Upper 4 (portrait) |
| `hero-brick-window.mp4` + `.jpg` | [Moving window shadow on a bedroom wall, Pexels 4099278](https://www.pexels.com/video/a-moving-window-shadow-on-the-bedroom-wall-4099278/) | `4099278-hd_1280_720_25fps.mp4` → 960 px wide | Lower 1 (landscape) |
| `hero-still-life-shadow.mp4` + `.jpg` | [Ceramic vase interior decor, Pexels 6963729](https://www.pexels.com/video/ceramic-cup-ceramic-vase-interior-decor-interior-decoration-6963729/) | `6963729-hd_1280_720_50fps.mp4` → 960 px wide | Lower 2 (landscape) |
| `hero-glass-tower.mp4` + `.jpg` | [Architectural design of a modern building, Pexels 7317314](https://www.pexels.com/video/architectural-design-of-a-modern-building-7317314/) | `7317314-hd_1280_720_25fps.mp4` → 960 px wide | Lower 3 (landscape) |
| `hero-sunlit-wall.mp4` + `.jpg` | [Sunlight through a window, time-lapse, Pexels 5250811](https://www.pexels.com/video/sun-light-coming-through-window-captured-at-time-lapse-5250811/) | `5250811-hd_1280_720_30fps.mp4` → 960 px wide | Lower 4 (landscape) |

## Photography

Credit for every entry: **Pexels contributor, under the Pexels free license**. Local names are `pexels-<id>.jpg`, downloaded at 1800 px wide.

| Local file | Source | Export in `studio-media.ts` → component, route | Display aspect |
| --- | --- | --- | --- |
| `pexels-28539226.jpg` | [Minimalist wooden desk](https://www.pexels.com/photo/minimalist-wooden-desk-in-modern-interior-28539226/) | `PATHWAY_MEDIA.no-website` (START) → `AudiencePathways`, `/` | 16:10 |
| `pexels-7534232.jpg` | [Modern office interior](https://www.pexels.com/photo/modern-design-for-the-office-interior-7534232/) | `PATHWAY_MEDIA.have-website` (IMPROVE) → `AudiencePathways`, `/` | 16:10 |
| `pexels-10761990.jpg` | [Architectural library](https://www.pexels.com/photo/salt-lake-city-library-interior-10761990/) | `PATHWAY_MEDIA.need-software` (EXPAND) → `AudiencePathways`, `/` | 16:10 |
| `pexels-5849392.jpg` | [Sunlit desk with lamp and vases](https://www.pexels.com/photo/room-interior-with-lamp-and-vases-on-table-near-wall-5849392/) | `ZERO_STAGE_MEDIA` → `DigitalPresenceStory`, `/`; `ROUTE_MEDIA.about` → `/about` | 4:3, header |
| `pexels-5511103.jpg` | [Modern office reception area](https://www.pexels.com/photo/reception-area-of-a-modern-business-office-5511103/) | `TOUCHPOINT_MEDIA["Physical environment"]` → `BrandPillars`, `/` | 16:10 |
| `pexels-6235120.jpg` | [Veterinary check-up](https://www.pexels.com/photo/a-pomeranian-getting-medical-check-up-in-a-clinic-6235120/) | `TOUCHPOINT_MEDIA.People`, `INDUSTRY_MEDIA.pet-care` → `BrandPillars`, `BentoGrid`, `/` | 16:10 |
| `pexels-6612654.jpg` | [Barista serving coffee](https://www.pexels.com/photo/a-barista-serving-a-creamy-cup-of-coffee-6612654/) | `TOUCHPOINT_MEDIA.Service` → `BrandPillars`, `/` | 16:10 |
| `pexels-30059613.jpg` | [Podcast studio](https://www.pexels.com/photo/stylish-podcast-studio-with-modern-decor-30059613/) | `TOUCHPOINT_MEDIA.Communication` → `BrandPillars`, `/` | 16:10 |
| `pexels-8015474.jpg` | [Product packaging samples](https://www.pexels.com/photo/product-packaging-samples-8015474/) | `TOUCHPOINT_MEDIA.Product` → `BrandPillars`, `/` | 16:10 |
| `pexels-4884110.jpg` | [Laptop on a desk](https://www.pexels.com/photo/laptop-on-a-desk-4884110/) | `TOUCHPOINT_MEDIA.Website` → `BrandPillars`, `/` | 16:10 |
| `pexels-36631639.jpg` | [Modern office reception desk](https://www.pexels.com/photo/modern-office-reception-desk-design-36631639/) | `OFFICE_MEDIA.physical` → `OfficeDiptych` "Physical architecture", `/` | 4:5, 5:4 |
| `pexels-3747070.jpg` | [Laptop by a studio window](https://www.pexels.com/photo/laptop-on-desk-3747070/) | `OFFICE_MEDIA.digital` → `OfficeDiptych` "Digital flagship", `/` | 4:5, 5:4 |
| `pexels-4269264.jpg` | [Dental chair in a clinic](https://www.pexels.com/photo/a-dental-chair-in-a-clinic-4269264/) | `OFFICE_MEDIA["Dental clinic"]`, `INDUSTRY_MEDIA.dental-medical` → `OfficeExamplesStrip`, `BentoGrid`, web-design industry showcase | 4:5, 16:10 |
| `pexels-6388373.jpg` | [Architectural gym](https://www.pexels.com/photo/a-stainless-steel-basin-on-a-wooden-pole-in-the-middle-of-a-gym-6388373/) | `OFFICE_MEDIA.Gym` → `OfficeExamplesStrip`, gym `ConceptArtefacts`, web-design industry showcase | 4:5, 16:9 |
| `pexels-8926635.jpg` | [School interior](https://www.pexels.com/photo/interior-design-of-a-school-building-8926635/) | `OFFICE_MEDIA.School`, `INDUSTRY_MEDIA.education` → `OfficeExamplesStrip`, `BentoGrid` | 4:5, 16:10 |
| `pexels-33827310.jpg` | [Office with wooden furniture](https://www.pexels.com/photo/modern-office-interior-with-wooden-furniture-33827310/) | `OFFICE_MEDIA["Professional office"]` → `OfficeExamplesStrip`, `/`; `ROUTE_MEDIA.contact` → `/contact` | 4:5, header |
| `pexels-4087402.jpg` | [Designer's desk with laptop](https://www.pexels.com/photo/apple-macbook-on-desk-of-designer-4087402/) | `CAPABILITY_MEDIA.brand-digital-presence` → `ServicesBento`, `/`; `ROUTE_MEDIA.services` → `/services` | 4:3, header |
| `pexels-31771712.jpg` | [Warm wooden office with glass doors](https://www.pexels.com/photo/warm-wooden-office-interior-decor-with-glass-doors-31771712/) | `CAPABILITY_MEDIA.applications-software` → `ServicesBento`, `/`, `/services` | 4:3 |
| `pexels-16018144.jpg` | [Code on a monitor](https://www.pexels.com/photo/code-on-monitor-16018144/) | `CAPABILITY_MEDIA.ai-automation` → `ServicesBento`, `/`, `/services` | 4:3 |
| `pexels-4061560.jpg` | [Delivery box on a windowsill](https://www.pexels.com/photo/carton-delivery-box-on-windowsill-4061560/) | `INDUSTRY_MEDIA.online-delivery` → `BentoGrid`, `/` | 16:10 |
| `pexels-34496701.jpg` | [Boutique hotel room](https://www.pexels.com/photo/luxurious-boutique-hotel-room-in-mumbai-34496701/) | `INDUSTRY_MEDIA.hotel-booking` → `BentoGrid`, `/` | 16:10 |
| `pexels-34549311.jpg` | [Warm-lit minimalist interior](https://www.pexels.com/photo/minimalist-interior-design-with-warm-lighting-34549311/) | `INDUSTRY_MEDIA.consulting` → `BentoGrid`, `/`; `ROUTE_MEDIA.solutions` → `/solutions` | 16:10, header |
| `pexels-6389892.jpg` | [Rustic training club](https://www.pexels.com/photo/people-rope-sport-rustic-6389892/) | `INDUSTRY_MEDIA.gym-fitness` → `BentoGrid`, `/` | 16:10 |
| `pexels-9594426.jpg` | [Clothing in a paper box](https://www.pexels.com/photo/fashion-clothing-paper-box-9594426/) | `INDUSTRY_MEDIA.ecommerce` → `BentoGrid`, `/` | 16:10 |
| `pexels-7988080.jpg` | [Developer at a monitor](https://www.pexels.com/photo/a-man-using-computer-office-7988080/) | `INDUSTRY_MEDIA.saas-platform` → `BentoGrid`, `/` | 16:10 |
| `pexels-3747479.jpg` | [Library interior](https://www.pexels.com/photo/library-interior-3747479/) | `INDUSTRY_MEDIA.seo-blogs` → `BentoGrid`, `/`; `ROUTE_MEDIA.blogs` → `BlogHeader`, `/blogs/**` | 16:10, header |
| `pexels-6077861.jpg` | [Balance scale on a desk](https://www.pexels.com/photo/a-balance-scale-on-a-table-6077861/) | `INDUSTRY_MEDIA.legal-services` → `BentoGrid`, `/` | 16:10 |
| `pexels-34147402.jpg` | [Workspace with laptop and notebook](https://www.pexels.com/photo/minimalist-workspace-with-laptop-and-notebook-34147402/) | `PROCESS_MEDIA[0]` Phase 01 → `ProcessTimeline`, `/`; `ROUTE_MEDIA.process` → `/process` | 3:1, header |
| `pexels-7046172.jpg` | [Wooden cabinetry in a workroom](https://www.pexels.com/photo/wooden-cabinet-and-chair-placed-at-table-in-workroom-7046172/) | `PROCESS_MEDIA[1]` Phase 02 → `ProcessTimeline`, `/` | 3:1 |
| `pexels-7534220.jpg` | [Office corridor and kitchen](https://www.pexels.com/photo/interior-of-office-with-corridor-and-kitchen-7534220/) | `PROCESS_MEDIA[2]` Phase 03 → `ProcessTimeline`, `/` | 3:1 |
| `pexels-36286295.jpg` | [Luminous office hall](https://www.pexels.com/photo/modern-luxurious-office-interior-with-lighting-36286295/) | `PROCESS_MEDIA[3]` Phase 04 → `ProcessTimeline`, `/` | 3:1 |

## Replaced in this revision

| Removed file | Problem | Replacement |
| --- | --- | --- |
| `pexels-31844508.jpg` | Dental reception with a third-party clinic logo ("Dr. Hager's") on the wall | `pexels-36631639.jpg` (unbranded reception) |
| `pexels-6850547.jpg` | Clothing boutique / macramé table, used in Capabilities and Process Phase 01 | `pexels-4087402.jpg` (Capabilities) and `pexels-34147402.jpg` (Phase 01) |
| `pexels-26834971.jpg` | Fluorescent meeting room with framed certificates | `pexels-31771712.jpg` (warm timber studio) |
| `pexels-6850606.jpg` | Clothing atelier repeated across pathways, touchpoints, diptych and industries | `pexels-28539226.jpg`, `pexels-4884110.jpg`, `pexels-3747070.jpg`, `pexels-34549311.jpg` |
| `pexels-18260207.jpg` | Dated hotel lobby used for the Service touchpoint | `pexels-6612654.jpg` |
| `pexels-19439930.jpg` | Wedding décor used as a hero poster | Hero first-frame stills |
| `fallback-01.png` … `fallback-08.png` | Procedural grey/beige gradients | Real local photographs and video stills |

## Swap procedure

1. Change the id and slug in `src/lib/studio-media.ts` and the matching entry in `scripts/download-studio-media.mjs`.
2. Run `node scripts/download-studio-media.mjs`, then `--check`. Both must exit 0.
3. Delete the old file from `public/media/studio-redesign/` and update this manifest.
