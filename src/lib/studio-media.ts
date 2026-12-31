export type EditorialMediaAsset = {
  id: string;
  title: string;
  image: string;
  source: string;
  credit: string;
  fallback: string;
  video?: string;
  videoSource?: string;
  aspect: string;
  position?: string;
};

const pexelsImage = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1800`;
const pexelsSource = (slug: string, id: number) =>
  `https://www.pexels.com/photo/${slug}-${id}/`;
const mixkitVideo = (slug: string, id: number) =>
  `https://assets.mixkit.co/videos/preview/mixkit-${slug}-${id}-large.mp4`;
const mixkitSource = (slug: string, id: number) =>
  `https://mixkit.co/free-stock-video/${slug}-${id}/`;
const fallback = (index: number) =>
  `/media/studio-redesign/fallback-${String((index % 8) + 1).padStart(2, "0")}.png`;

type HeroMediaRow = readonly [
  id: string,
  title: string,
  photoId: number,
  photoSlug: string,
  videoSlug: string,
  videoId: number,
];

const HERO_MEDIA_ROWS = [
  ["city-dusk", "Modern buildings at dusk", 18260207, "lobby-in-a-hotel", "modern-buildings-at-dusk", 4409],
  ["minimal-room", "Minimalist room with wooden furniture", 6850606, "interior-of-light-atelier-with-minimalist-furniture-and-potted-plants", "minimalist-room-with-wooden-furniture", 3091],
  ["city-architecture", "Modern buildings of a city", 10761990, "salt-lake-city-library-interior", "modern-buildings-of-a-city", 4489],
  ["warm-living", "Modern living room with wooden furniture", 7534220, "interior-of-office-with-corridor-and-kitchen", "modern-living-room-with-wooden-furniture", 3090],
  ["boutique-room", "White luxury boutique hotel room", 19439930, "luxury-interior-design-in-hotel", "white-luxury-boutique-hotel-room", 4046],
  ["hotel-minimal", "Hotel room with modern minimalist style", 34496701, "luxurious-boutique-hotel-room-in-mumbai", "hotel-room-with-modern-minimalist-style", 4488],
  ["beam-light", "Steel beam ceiling in red sunlight", 3747479, "library-interior", "beam-ceiling", 2945],
  ["night-terrace", "Terrace of a building at night", 6850547, "interior-of-atelier-with-table-and-clothes-on-hangers", "terrace-of-a-building-at-night", 3114],
] as const satisfies readonly HeroMediaRow[];

export const HERO_MEDIA: readonly EditorialMediaAsset[] = HERO_MEDIA_ROWS.map(
  ([id, title, photoId, photoSlug, videoSlug, videoId], index) => ({
    id,
    title,
    image: pexelsImage(photoId),
    source: pexelsSource(photoSlug, photoId),
    credit: "Pexels contributor",
    fallback: fallback(index),
    video: mixkitVideo(videoSlug, videoId),
    videoSource: mixkitSource(videoSlug, videoId),
    aspect: index < 4 ? "3:5" : "3:2",
  }),
);

function photo(
  id: string,
  title: string,
  photoId: number,
  slug: string,
  index: number,
  aspect = "16:10",
  position = "center",
): EditorialMediaAsset {
  return {
    id,
    title,
    image: pexelsImage(photoId),
    source: pexelsSource(slug, photoId),
    credit: "Pexels contributor",
    fallback: fallback(index),
    aspect,
    position,
  };
}

export const PATHWAY_MEDIA = {
  "no-website": photo("path-start", "Sunlit creative atelier", 6850606, "interior-of-light-atelier-with-minimalist-furniture-and-potted-plants", 0),
  "have-website": photo("path-improve", "Refined modern office", 7534220, "interior-of-office-with-corridor-and-kitchen", 1),
  "need-software": photo("path-expand", "Modern architectural library", 10761990, "salt-lake-city-library-interior", 2),
} as const;

export const ZERO_STAGE_MEDIA = photo(
  "starting-zero",
  "Warm creative studio in architectural daylight",
  6850547,
  "interior-of-atelier-with-table-and-clothes-on-hangers",
  3,
  "4:3",
  "center",
);

export const TOUCHPOINT_MEDIA = {
  "Physical environment": photo("touchpoint-environment", "Minimal architectural environment", 10761990, "salt-lake-city-library-interior", 0),
  People: photo("touchpoint-people", "Pet care team at work", 6235120, "a-pomeranian-getting-medical-check-up-in-a-clinic", 1, "16:10", "center 35%"),
  Service: photo("touchpoint-service", "Luxury hospitality service environment", 18260207, "lobby-in-a-hotel", 2),
  Communication: photo("touchpoint-communication", "Quiet consulting studio", 26834971, "interior-of-an-office", 3),
  Product: photo("touchpoint-product", "Tactile minimalist product packaging", 8015474, "product-packaging-samples", 4),
  Website: photo("touchpoint-website", "Editorial digital workspace", 6850606, "interior-of-light-atelier-with-minimalist-furniture-and-potted-plants", 5),
} as const;

export const OFFICE_MEDIA = {
  physical: photo("office-physical", "Minimalist architectural reception", 31844508, "modern-luxury-clinic-reception-interior-design", 0, "4:5"),
  digital: photo("office-digital", "Tactile creative atelier", 6850606, "interior-of-light-atelier-with-minimalist-furniture-and-potted-plants", 1, "4:5"),
  "Dental clinic": photo("office-dental", "Calm modern dental clinic", 4269264, "a-dental-chair-in-a-clinic", 2, "4:5"),
  Gym: photo("office-gym", "Moody architectural training club", 6388373, "a-stainless-steel-basin-on-a-wooden-pole-in-the-middle-of-a-gym", 3, "4:5"),
  School: photo("office-school", "Warm modern learning space", 8926635, "interior-design-of-a-school-building", 4, "4:5"),
  "Professional office": photo("office-professional", "Quiet executive design office", 7534220, "interior-of-office-with-corridor-and-kitchen", 5, "4:5"),
} as const;

export const CAPABILITY_MEDIA = {
  "brand-digital-presence": photo("capability-brand", "Brand and digital craft studio", 6850547, "interior-of-atelier-with-table-and-clothes-on-hangers", 0, "4:3"),
  "applications-software": photo("capability-software", "Architectural systems workspace", 26834971, "interior-of-an-office", 1, "4:3"),
  "ai-automation": photo("capability-automation", "Abstract architectural light and structure", 10761990, "salt-lake-city-library-interior", 2, "4:3"),
} as const;

export const INDUSTRY_MEDIA = {
  "online-delivery": photo("industry-delivery", "Online delivery packaging", 4061560, "carton-delivery-box-on-windowsill", 0),
  "hotel-booking": photo("industry-hotel", "Boutique hospitality interior", 34496701, "luxurious-boutique-hotel-room-in-mumbai", 1),
  "pet-care": photo("industry-pet", "Modern veterinary care", 6235120, "a-pomeranian-getting-medical-check-up-in-a-clinic", 2),
  consulting: photo("industry-consulting", "Refined consulting atelier", 6850606, "interior-of-light-atelier-with-minimalist-furniture-and-potted-plants", 3),
  education: photo("industry-education", "Modern educational architecture", 8926635, "interior-design-of-a-school-building", 4),
  "gym-fitness": photo("industry-gym", "Moody high-end training club", 6389892, "people-rope-sport-rustic", 5),
  "dental-medical": photo("industry-dental", "Sunlit modern dental clinic", 4269264, "a-dental-chair-in-a-clinic", 6),
  ecommerce: photo("industry-commerce", "Minimal product packaging", 9594426, "fashion-clothing-paper-box", 7),
  "saas-platform": photo("industry-saas", "Modern systems office", 26834971, "interior-of-an-office", 0),
  "seo-blogs": photo("industry-editorial", "Architectural editorial library", 3747479, "library-interior", 1),
  "legal-services": photo("industry-legal", "Legal office and balance scale", 6077861, "a-balance-scale-on-a-table", 2),
} as const;

export const PROCESS_MEDIA = [
  photo("process-understand", "Research desk in a creative atelier", 6850547, "interior-of-atelier-with-table-and-clothes-on-hangers", 0, "3:1"),
  photo("process-shape", "Material and product studies", 8015474, "product-packaging-samples", 1, "3:1"),
  photo("process-build", "Structured systems workspace", 7534220, "interior-of-office-with-corridor-and-kitchen", 2, "3:1"),
  photo("process-launch", "Architecture opening into daylight", 10761990, "salt-lake-city-library-interior", 3, "3:1"),
] as const;

export const ROUTE_MEDIA = {
  services: CAPABILITY_MEDIA["brand-digital-presence"],
  process: PROCESS_MEDIA[0],
  about: ZERO_STAGE_MEDIA,
  solutions: INDUSTRY_MEDIA.consulting,
  blogs: INDUSTRY_MEDIA["seo-blogs"],
  contact: OFFICE_MEDIA["Professional office"],
} as const;
