# Studio Redesign Asset Manifest

## Delivery status

The sandbox blocks `images.pexels.com`, `assets.mixkit.co`, and npm with HTTP 403 at the network tunnel. The implementation therefore follows the required blocked-network path:

- Runtime media uses the verified Pexels and Mixkit CDN URLs below.
- `next.config.ts` allowlists `images.pexels.com`, `videos.pexels.com`, and `assets.mixkit.co`.
- Every media surface renders one of eight local raster fallbacks first, so a blocked CDN never produces a broken frame.
- `scripts/download-studio-media.mjs` downloads all selected source files, rejects images under 25 KB, validates JPEG headers, validates MP4 `ftyp` headers, and leaves `.part` files out of the site.
- `node scripts/download-studio-media.mjs --fallbacks-only` regenerates the local raster fallbacks without packages. Run the script without the flag from a network that can reach Pexels and Mixkit to populate local `.jpg` and `.mp4` files.

All stock is used only as editorial atmosphere. Client work remains clearly isolated in the homepage portfolio.

## Local fallback posters

| Local path | Type | Dimensions | Used by |
| --- | --- | ---: | --- |
| `public/media/studio-redesign/fallback-01.png` | Generated raster fallback | 960×1200 | Hero, pathways, touchpoints, capabilities, industries, process, route headers |
| `public/media/studio-redesign/fallback-02.png` | Generated raster fallback | 960×1200 | Same media system, alternate warm-film composition |
| `public/media/studio-redesign/fallback-03.png` | Generated raster fallback | 960×1200 | Same media system, alternate warm-film composition |
| `public/media/studio-redesign/fallback-04.png` | Generated raster fallback | 960×1200 | Same media system, alternate warm-film composition |
| `public/media/studio-redesign/fallback-05.png` | Generated raster fallback | 960×1200 | Same media system, alternate warm-film composition |
| `public/media/studio-redesign/fallback-06.png` | Generated raster fallback | 960×1200 | Same media system, alternate warm-film composition |
| `public/media/studio-redesign/fallback-07.png` | Generated raster fallback | 960×1200 | Same media system, alternate warm-film composition |
| `public/media/studio-redesign/fallback-08.png` | Generated raster fallback | 960×1200 | Same media system, alternate warm-film composition |

## Stock videos

Credit for every entry: **Mixkit contributor, under the Mixkit Stock Video Free License**. Runtime component: `src/components/home/hero-stage.tsx`, route `/`. Top cells use portrait crops; lower cells use short landscape crops. All videos use `autoPlay loop muted playsInline preload="metadata"` and local poster fallbacks.

| Intended local path | Source and credit | Cell / aspect |
| --- | --- | --- |
| `public/media/studio-redesign/city-dusk.mp4` | [Modern buildings at dusk, Mixkit](https://mixkit.co/free-stock-video/modern-buildings-at-dusk-4409/) | Hero upper cell 1 / 3:5 crop |
| `public/media/studio-redesign/minimal-room.mp4` | [Minimalist room with wooden furniture, Mixkit](https://mixkit.co/free-stock-video/minimalist-room-with-wooden-furniture-3091/) | Hero upper cell 2 / 3:5 crop |
| `public/media/studio-redesign/city-architecture.mp4` | [Modern buildings of a city, Mixkit](https://mixkit.co/free-stock-video/modern-buildings-of-a-city-4489/) | Hero upper cell 3 / 3:5 crop |
| `public/media/studio-redesign/warm-living.mp4` | [Modern living room with wooden furniture, Mixkit](https://mixkit.co/free-stock-video/modern-living-room-with-wooden-furniture-3090/) | Hero upper cell 4 / 3:5 crop |
| `public/media/studio-redesign/boutique-room.mp4` | [White luxury boutique hotel room, Mixkit](https://mixkit.co/free-stock-video/white-luxury-boutique-hotel-room-4046/) | Hero lower cell 1 / 3:2 crop |
| `public/media/studio-redesign/hotel-minimal.mp4` | [Hotel room with modern minimalist style, Mixkit](https://mixkit.co/free-stock-video/hotel-room-with-modern-minimalist-style-4488/) | Hero lower cell 2 / 3:2 crop |
| `public/media/studio-redesign/beam-light.mp4` | [Beam ceiling, Mixkit](https://mixkit.co/free-stock-video/beam-ceiling-2945/) | Hero lower cell 3 / 3:2 crop |
| `public/media/studio-redesign/night-terrace.mp4` | [Terrace of a building at night, Mixkit](https://mixkit.co/free-stock-video/terrace-of-a-building-at-night-3114/) | Hero lower cell 4 / 3:2 crop |

## Stock photography

Credit for every entry: **Pexels contributor, under the Pexels free commercial-use license**. The linked source page remains the authority for the photographer credit and license record. Intended local names match the downloader output.

| Intended local path | Source | Exact component and route | Display aspect |
| --- | --- | --- | --- |
| `pexels-6850606.jpg` | [Light minimalist atelier](https://www.pexels.com/photo/interior-of-light-atelier-with-minimalist-furniture-and-potted-plants-6850606/) | `AudiencePathways`, `BrandPillars`, `ServiceVerticals`, `/services`, homepage `/` | 16:10, 4:3, 5:2 |
| `pexels-7534220.jpg` | [Office corridor and kitchen](https://www.pexels.com/photo/interior-of-office-with-corridor-and-kitchen-7534220/) | `AudiencePathways`, `OfficeExamplesStrip`, `ProcessTimeline`, homepage `/` | 16:10, 4:5, 3:1 |
| `pexels-10761990.jpg` | [Modern architectural library](https://www.pexels.com/photo/salt-lake-city-library-interior-10761990/) | `AudiencePathways`, `BrandPillars`, `ServiceVerticals`, `ProcessTimeline`, homepage `/` | 16:10, 4:3, 3:1 |
| `pexels-6850547.jpg` | [Sunlit fashion atelier](https://www.pexels.com/photo/interior-of-atelier-with-table-and-clothes-on-hangers-6850547/) | `DigitalPresenceStory`, `ServiceVerticals`, `/about`, homepage `/` | 4:3, 5:2 |
| `pexels-6235120.jpg` | [Modern veterinary care](https://www.pexels.com/photo/a-pomeranian-getting-medical-check-up-in-a-clinic-6235120/) | `BrandPillars`, `BentoGrid` Pet Care, homepage `/` | 16:10 |
| `pexels-18260207.jpg` | [Hotel lobby](https://www.pexels.com/photo/lobby-in-a-hotel-18260207/) | `BrandPillars` Service touchpoint, hero poster, homepage `/` | 16:10, cell crop |
| `pexels-26834971.jpg` | [Modern office](https://www.pexels.com/photo/interior-of-an-office-26834971/) | `BrandPillars`, `ServiceVerticals`, `BentoGrid` Consulting and SaaS, homepage `/` | 16:10, 4:3 |
| `pexels-8015474.jpg` | [Minimal product packaging](https://www.pexels.com/photo/product-packaging-samples-8015474/) | `BrandPillars` Product, `ProcessTimeline`, homepage `/` | 16:10, 3:1 |
| `pexels-31844508.jpg` | [Modern clinic reception](https://www.pexels.com/photo/modern-luxury-clinic-reception-interior-design-31844508/) | `OfficeDiptych` physical architecture, `/` | 4:5 |
| `pexels-4269264.jpg` | [Modern dental clinic](https://www.pexels.com/photo/a-dental-chair-in-a-clinic-4269264/) | `OfficeExamplesStrip`, `BentoGrid` Dental & Medical, web-design industries, `/` and `/services/web-design` | 4:5, 16:10 |
| `pexels-6388373.jpg` | [Moody architectural gym](https://www.pexels.com/photo/a-stainless-steel-basin-on-a-wooden-pole-in-the-middle-of-a-gym-6388373/) | `OfficeExamplesStrip`, gym concept artefacts, `/` and gym solution route | 4:5, 16:9 |
| `pexels-8926635.jpg` | [Modern school interior](https://www.pexels.com/photo/interior-design-of-a-school-building-8926635/) | `OfficeExamplesStrip`, `BentoGrid` Education, web-design industries, `/` | 4:5, 16:10 |
| `pexels-4061560.jpg` | [Online delivery packaging](https://www.pexels.com/photo/carton-delivery-box-on-windowsill-4061560/) | `BentoGrid` Online Delivery, `/` | 16:10 |
| `pexels-34496701.jpg` | [Boutique hotel room](https://www.pexels.com/photo/luxurious-boutique-hotel-room-in-mumbai-34496701/) | `BentoGrid` Hotel Booking and hero poster, `/` | 16:10, cell crop |
| `pexels-6389892.jpg` | [Rustic training club](https://www.pexels.com/photo/people-rope-sport-rustic-6389892/) | `BentoGrid` Gym & Fitness, `/` | 16:10 |
| `pexels-9594426.jpg` | [Tactile e-commerce packaging](https://www.pexels.com/photo/fashion-clothing-paper-box-9594426/) | `BentoGrid` E-commerce, `/` | 16:10 |
| `pexels-3747479.jpg` | [Architectural library interior](https://www.pexels.com/photo/library-interior-3747479/) | `BentoGrid` SEO Blogs, `BlogHeader`, hero poster, `/` and `/blogs/**` | 16:10, 5:2 |
| `pexels-6077861.jpg` | [Legal office balance scale](https://www.pexels.com/photo/a-balance-scale-on-a-table-6077861/) | `BentoGrid` Legal Services, `/` | 16:10 |
| `pexels-19439930.jpg` | [Luxury interior](https://www.pexels.com/photo/luxury-interior-design-in-hotel-19439930/) | Hero lower-cell poster, `/` | 3:2 crop |

## Swap procedure

1. Run `node scripts/download-studio-media.mjs` from a network that permits Pexels and Mixkit.
2. Confirm the script reports `saved` or `ok` for every file. It exits non-zero for blocked, undersized, or invalid media.
3. To use local files exclusively, replace the corresponding remote URL in `src/lib/studio-media.ts` with `/media/studio-redesign/<filename>`.
4. Keep the same aspect and object position to avoid layout shift. Update this manifest whenever a source changes.
