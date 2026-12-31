/**
 * Editorial stock media for the studio redesign. Every file is stored locally
 * under `public/media/studio-redesign/` (see ASSET_MANIFEST.md and
 * `scripts/download-studio-media.mjs`), so no surface depends on a third-party
 * CDN at runtime. Stock is atmosphere only; client work stays in the
 * homepage portfolio showcase.
 */
export type EditorialMediaAsset = {
  id: string;
  title: string;
  /** Local `.jpg` path. For hero cells this is the first frame of the loop. */
  image: string;
  /** Pexels page that records the photographer credit and license. */
  source: string;
  credit: string;
  /** Local muted, seamless-loop `.mp4`. */
  video?: string;
  videoSource?: string;
  aspect: string;
  position?: string;
};

const MEDIA_ROOT = "/media/studio-redesign";
const CREDIT = "Pexels contributor";

const localPhoto = (photoId: number) => `${MEDIA_ROOT}/pexels-${photoId}.jpg`;
const pexelsPhotoPage = (slug: string, photoId: number) =>
  `https://www.pexels.com/photo/${slug}-${photoId}/`;
const pexelsVideoPage = (slug: string, videoId: number) =>
  `https://www.pexels.com/video/${slug}-${videoId}/`;

type HeroMediaRow = readonly [
  id: string,
  title: string,
  videoId: number,
  videoSlug: string,
  position: string,
];

/** Top four cells are tall portrait windows, lower four short landscape ones. */
const HERO_MEDIA_ROWS = [
  ["hero-ribbed-arcade", "White ribbed arcade rising into daylight", 7076540, "modern-architecture", "center"],
  ["hero-amber-glass", "Amber sunset through frosted glass panels", 7066733, "video-of-a-shadows-on-the-wall", "center"],
  ["hero-stone-wall", "Raking light along a dressed stone wall", 9245557, "a-cement-wall", "center"],
  ["hero-window-light", "Window light moving across a dark wall", 5712539, "window-sunlight-on-wall", "center"],
  ["hero-brick-window", "Warm window shadow on a brick studio wall", 4099278, "a-moving-window-shadow-on-the-bedroom-wall", "center"],
  ["hero-still-life-shadow", "Still life and a slow-moving window shadow", 6963729, "ceramic-cup-ceramic-vase-interior-decor-interior-decoration", "center"],
  ["hero-glass-tower", "Glass office tower at dusk", 7317314, "architectural-design-of-a-modern-building", "center"],
  ["hero-sunlit-wall", "Sunlight crossing a quiet interior wall", 5250811, "sun-light-coming-through-window-captured-at-time-lapse", "center"],
] as const satisfies readonly HeroMediaRow[];

export const HERO_MEDIA: readonly EditorialMediaAsset[] = HERO_MEDIA_ROWS.map(
  ([id, title, videoId, videoSlug, position], index) => ({
    id,
    title,
    image: `${MEDIA_ROOT}/${id}.jpg`,
    source: pexelsVideoPage(videoSlug, videoId),
    credit: CREDIT,
    video: `${MEDIA_ROOT}/${id}.mp4`,
    videoSource: pexelsVideoPage(videoSlug, videoId),
    aspect: index < 4 ? "3:5" : "3:2",
    position,
  }),
);

function photo(
  id: string,
  title: string,
  photoId: number,
  slug: string,
  aspect = "16:10",
  position = "center",
): EditorialMediaAsset {
  return {
    id,
    title,
    image: localPhoto(photoId),
    source: pexelsPhotoPage(slug, photoId),
    credit: CREDIT,
    aspect,
    position,
  };
}

export const PATHWAY_MEDIA = {
  "no-website": photo("path-start", "Clean wooden desk ready for a first build", 28539226, "minimalist-wooden-desk-in-modern-interior", "16:10", "center 60%"),
  "have-website": photo("path-improve", "Bright refined office workspace", 7534232, "modern-design-for-the-office-interior"),
  "need-software": photo("path-expand", "Modern architectural library", 10761990, "salt-lake-city-library-interior"),
} as const;

export const ZERO_STAGE_MEDIA = photo(
  "starting-zero",
  "Warm sunlit studio desk",
  5849392,
  "room-interior-with-lamp-and-vases-on-table-near-wall",
  "4:3",
  "center",
);

export const TOUCHPOINT_MEDIA = {
  "Physical environment": photo("touchpoint-environment", "Contemporary office lobby architecture", 5511103, "reception-area-of-a-modern-business-office"),
  People: photo("touchpoint-people", "Pet care team at work", 6235120, "a-pomeranian-getting-medical-check-up-in-a-clinic", "16:10", "center 35%"),
  Service: photo("touchpoint-service", "Barista serving coffee at a warm counter", 6612654, "a-barista-serving-a-creamy-cup-of-coffee"),
  Communication: photo("touchpoint-communication", "Warm recording studio for conversations", 30059613, "stylish-podcast-studio-with-modern-decor"),
  Product: photo("touchpoint-product", "Tactile minimalist product packaging", 8015474, "product-packaging-samples"),
  Website: photo("touchpoint-website", "Open laptop in soft morning light", 4884110, "laptop-on-a-desk"),
} as const;

export const OFFICE_MEDIA = {
  physical: photo("office-physical", "Minimal unbranded reception desk", 36631639, "modern-office-reception-desk-design", "4:5"),
  digital: photo("office-digital", "Laptop beside a tall studio window", 3747070, "laptop-on-desk", "4:5"),
  "Dental clinic": photo("office-dental", "Calm modern dental clinic", 4269264, "a-dental-chair-in-a-clinic", "4:5"),
  Gym: photo("office-gym", "Moody architectural training club", 6388373, "a-stainless-steel-basin-on-a-wooden-pole-in-the-middle-of-a-gym", "4:5"),
  School: photo("office-school", "Warm modern learning space", 8926635, "interior-design-of-a-school-building", "4:5"),
  "Professional office": photo("office-professional", "Composed private office with glass partition", 33827310, "modern-office-interior-with-wooden-furniture", "4:5"),
} as const;

export const CAPABILITY_MEDIA = {
  "brand-digital-presence": photo("capability-brand", "Web designer's desk with laptop and tools", 4087402, "apple-macbook-on-desk-of-designer", "4:3"),
  "applications-software": photo("capability-software", "Warm timber engineering studio", 31771712, "warm-wooden-office-interior-decor-with-glass-doors", "4:3"),
  "ai-automation": photo("capability-automation", "Code glowing on a monitor in a dark room", 16018144, "code-on-monitor", "4:3"),
} as const;

export const INDUSTRY_MEDIA = {
  "online-delivery": photo("industry-delivery", "Online delivery packaging", 4061560, "carton-delivery-box-on-windowsill"),
  "hotel-booking": photo("industry-hotel", "Boutique hospitality interior", 34496701, "luxurious-boutique-hotel-room-in-mumbai"),
  "pet-care": photo("industry-pet", "Modern veterinary care", 6235120, "a-pomeranian-getting-medical-check-up-in-a-clinic"),
  consulting: photo("industry-consulting", "Dark timber consulting office", 34549311, "minimalist-interior-design-with-warm-lighting"),
  education: photo("industry-education", "Modern educational architecture", 8926635, "interior-design-of-a-school-building"),
  "gym-fitness": photo("industry-gym", "Moody high-end training club", 6389892, "people-rope-sport-rustic"),
  "dental-medical": photo("industry-dental", "Sunlit modern dental clinic", 4269264, "a-dental-chair-in-a-clinic"),
  ecommerce: photo("industry-commerce", "Minimal product packaging", 9594426, "fashion-clothing-paper-box"),
  "saas-platform": photo("industry-saas", "Developer building a software product", 7988080, "a-man-using-computer-office"),
  "seo-blogs": photo("industry-editorial", "Architectural editorial library", 3747479, "library-interior"),
  "legal-services": photo("industry-legal", "Legal office and balance scale", 6077861, "a-balance-scale-on-a-table"),
} as const;

export const PROCESS_MEDIA = [
  photo("process-understand", "Research desk in raking sunlight", 34147402, "minimalist-workspace-with-laptop-and-notebook", "3:1"),
  photo("process-shape", "Timber and material studies", 7046172, "wooden-cabinet-and-chair-placed-at-table-in-workroom", "3:1"),
  photo("process-build", "Structured systems workspace", 7534220, "interior-of-office-with-corridor-and-kitchen", "3:1"),
  photo("process-launch", "Luminous hall opening to launch", 36286295, "modern-luxurious-office-interior-with-lighting", "3:1"),
] as const;

export const ROUTE_MEDIA = {
  services: CAPABILITY_MEDIA["brand-digital-presence"],
  process: PROCESS_MEDIA[0],
  about: ZERO_STAGE_MEDIA,
  solutions: INDUSTRY_MEDIA.consulting,
  blogs: INDUSTRY_MEDIA["seo-blogs"],
  contact: OFFICE_MEDIA["Professional office"],
} as const;
