export type TrackKind = "video" | "code" | "ml";

export type Work = {
  id: string;
  title: string;
  cat: "ads" | "ugc" | "film" | "anim" | "doc";
  catLabel: string;
  year: string;
  duration: string;
  file: string; // file name inside the media bucket (or /media for local dev)
  poster: string; // file in /public/posters
  portrait?: boolean;
  confidential?: boolean;
  blurb: string;
  tools: string[];
};

export const WORK_FILTERS = [
  { id: "all", label: "All" },
  { id: "ads", label: "Commercial ads" },
  { id: "ugc", label: "AI UGC · USA (9:16)" },
  { id: "film", label: "Films" },
  { id: "anim", label: "Animation" },
  { id: "doc", label: "Documentary" }
] as const;

export const WORKS: Work[] = [
  {
    id: "auto-ev", title: "Luxury EV studio commercial", cat: "ads", catLabel: "Commercial ad · 16:9", year: "2026", duration: "1:38",
    file: "automotive-ev-ad.mp4", poster: "poster-automotive.jpg",
    blurb: "Fully AI-generated automotive commercial: cinematic studio lighting, choreographed camera moves and product-accurate realism.",
    tools: ["Generative video", "Shot design", "Premiere Pro"]
  },
  {
    id: "sock-ugc", title: "US Compression Socks — 3-Hook UGC Ad Showcase", cat: "ugc", catLabel: "AI UGC Campaign · USA · 9:16", year: "2026", duration: "0:41",
    file: "sock-ugc-showcase.mp4", poster: "poster-sock-showcase.jpg", portrait: true,
    blurb: "American-market paid-social UGC campaign cut into one punchy 9:16 showcase: three scroll-stopping hook variations (watermelon stretch, drawer graveyard, tight-sock mark) Whip-cut into the full 7-shot conversion story with pop-in captions, mature US AI voiceover and locked 7XL product design.",
    tools: ["Omni Flash 1.1", "Seedance 2.0 Fast", "3-Hook A/B/C Edit", "9:16 Vertical"]
  },
  {
    id: "fmcg", title: "FMCG product commercial", cat: "ads", catLabel: "Commercial ad · 16:9", year: "2026", duration: "1:17",
    file: "fmcg-product-ad.mp4", poster: "poster-fmcg.jpg",
    blurb: "Packaged-goods spot with volumetric backlight, macro particle motion and brand-accurate packaging.",
    tools: ["Generative video", "Product consistency", "Sound design"]
  },
  {
    id: "psa", title: "Cinematic PSA: One Second Decision", cat: "film", catLabel: "Cinematic PSA", year: "2026", duration: "0:59",
    file: "awqaf-psa.mp4", poster: "poster-awqaf-psa.jpg", confidential: true,
    blurb: "Road-safety film built on macro reflections, tension pacing and photorealistic storytelling.",
    tools: ["AI filmmaking", "Cinematography", "Edit"]
  },
  {
    id: "drama", title: "Photorealistic family drama", cat: "film", catLabel: "Human drama", year: "2026", duration: "3:43",
    file: "awqaf-drama.mp4", poster: "poster-awqaf-drama.jpg", confidential: true,
    blurb: "Multi-scene Egyptian drama with locked character consistency and synchronized Arabic dialogue and lip-sync.",
    tools: ["Character lock", "Lip-sync", "Arabic VO"]
  },
  {
    id: "anim3d", title: "3D animated story: Patience", cat: "anim", catLabel: "3D animation", year: "2026", duration: "3:29",
    file: "awqaf-3d.mp4", poster: "poster-awqaf-3d.jpg", confidential: true,
    blurb: "Pixar-style educational story with consistent environments and expressive character acting.",
    tools: ["3D style", "Story", "Voice"]
  },
  {
    id: "anim2d", title: "2D illustrated awareness explainer", cat: "anim", catLabel: "2D animation", year: "2026", duration: "2:01",
    file: "awqaf-2d.mp4", poster: "poster-awqaf-2d.jpg", confidential: true,
    blurb: "Hand-drawn style explainer designed for clear educational pacing and viewer retention.",
    tools: ["2D style", "Explainer", "Motion"]
  },
  {
    id: "wildlife", title: "Wildlife documentary: Umbrella Bird", cat: "doc", catLabel: "Documentary", year: "2026", duration: "1:42",
    file: "awqaf-wildlife.mp4", poster: "poster-awqaf-wildlife.jpg", confidential: true,
    blurb: "Nature-documentary sequence with lush atmosphere, organic motion and documentary cinematography.",
    tools: ["Nature look", "Camera language", "Score"]
  }
];
