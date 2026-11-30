export type Project = {
  repo: string;
  title: string;
  track: "ai" | "mobile" | "web";
  status: string;
  text: string;
  bullets: string[];
  stack: string[];
  shots: string[];
  demoPath: string;
  featured?: boolean;
};

// Curated Top 8 Production & Research Systems ONLY — zero filler or beginner exercises.
// Every single project has cover screenshots AND a live interactive browser demo.
export const PROJECTS: Project[] = [
  {
    repo: "nabd-masr-health-platform", title: "Nabd Masr — National Digital Healthcare Ecosystem", track: "web", featured: true,
    status: "Co-founder · 5-Portal Working Prototype",
    text: "National-ID unified health platform connecting patients, doctors, pharmacies, hospitals and the Ministry of Health. Co-architected and presented directly to Egypt's Minister of Health & Population.",
    bullets: [
      "Patient portal: lifelong EHR, prescriptions, labs, vitals & appointments",
      "Doctor portal: smart e-prescriptions, SOAP clinical notes & referrals",
      "Pharmacy portal: real-time drug-drug interaction (DDI) alerts & alternatives",
      "Hospital ICU/ER command view & Ministry oversight dashboard"
    ],
    stack: ["HTML5", "Tailwind CSS", "Chart.js", "JavaScript", "Express", "PostgreSQL"],
    shots: ["nabd-patient.jpg", "nabd-doctor.jpg", "nabd-hospital.jpg", "nabd-pharmacy.jpg"],
    demoPath: "/demos/nabd-masr-health-platform/login.html"
  },
  {
    repo: "scamshield-ai", title: "ScamShield AI — Phishing, Link & Screenshot Detector", track: "ai", featured: true,
    status: "Production Prototype · Offline + Serverless AI",
    text: "Multi-modal threat scanner that evaluates suspicious messages, URLs and screenshots using client-side OCR, a deterministic rule engine, and an optional rate-limited Gemini serverless endpoint.",
    bullets: [
      "Text, URL and screenshot analysis via in-browser Tesseract.js OCR",
      "Zero client API keys — deterministic rules + server-side Gemini fallback",
      "Heuristic detection for risky TLDs, leet-speak & fake banking prompts",
      "Interactive 0–100 risk gauge and structured threat breakdown"
    ],
    stack: ["React 18", "TypeScript", "Vite", "Tesseract.js", "Gemini API", "Serverless"],
    shots: ["scamshield-1.jpg", "scamshield-2.jpg"],
    demoPath: "/demos/scamshield-ai/index.html"
  },
  {
    repo: "plant-disease-robustness-audit", title: "PlantVillage Shortcut & Leakage Audit (PyTorch Research)", track: "ai", featured: true,
    status: "Complete Research Suite · 38 Classes · 21 Shifts",
    text: "Reproducible empirical audit exposing leaf-level data leakage (32.9% overlap) and background shortcuts across deep classifiers on 5,700 PlantVillage triplets, paired with a Flask studio.",
    bullets: [
      "Leakage-free StratifiedGroupKFold vs. standard random split benchmark",
      "SmallCNN, MobileNetV3, ResNet-18, EfficientNet-B0 & HOG/LBP SVM baselines",
      "21 real-world corruption & background-replacement stress tests + Grad-CAM",
      "Automated publication-grade figure & manuscript pipeline"
    ],
    stack: ["Python", "PyTorch", "OpenCV", "scikit-learn", "Grad-CAM", "Flask"],
    shots: ["plant-gradcam.jpg", "plant-leakage.jpg", "plant-heatmap.jpg"],
    demoPath: "/demos/plant-disease-robustness-audit/index.html"
  },
  {
    repo: "sallahly-home-services", title: "Sallahly (صلّحلي) — On-Demand Home Services Marketplace", track: "web",
    status: "3-Portal Marketplace · Live Demo Backend",
    text: "Multi-role service dispatch platform connecting homeowners with ID-verified technicians across plumbing, electrical and HVAC, complete with live radar mapping.",
    bullets: [
      "Customer flow: photo + GPS request, live technician matching, tracking & rating",
      "Technician portal: active job queue, status progression & earnings wallet",
      "Admin command center: Leaflet live map, national-ID verification & categories",
      "Built-in offline localStorage backend for zero-setup interactive testing"
    ],
    stack: ["JavaScript ES6", "Tailwind CSS", "Firebase", "Leaflet Maps", "Chart.js"],
    shots: ["sallahly-1.jpg", "sallahly-2.jpg"],
    demoPath: "/demos/sallahly-home-services/index.html"
  },
  {
    repo: "mithaq-matchmaking", title: "Mithaq — Full-Stack Matchmaking Platform", track: "mobile",
    status: "Full-Stack Monorepo · Express 5 + Flutter",
    text: "End-to-end bilingual matchmaking system combining a typed Express 5, Prisma/PostgreSQL and Socket.io backend with a cross-platform Flutter Riverpod mobile app.",
    bullets: [
      "JWT + Firebase auth, structured profiles and weighted partner preferences",
      "Compatibility recommendation feed with mutual match state machine",
      "Low-latency real-time messaging over authenticated Socket.io rooms",
      "Moderation & reporting workflows, admin controls and Docker Compose setup"
    ],
    stack: ["Flutter", "Node.js", "TypeScript", "Express 5", "PostgreSQL", "Prisma", "Socket.io"],
    shots: ["mithaq-1.jpg", "mithaq-2.jpg"],
    demoPath: "/demos/mithaq-matchmaking/index.html"
  },
  {
    repo: "hitu-university-app", title: "Multi-University Student & Faculty Portal", track: "mobile",
    status: "Flutter App · ~25 Screens · Web Demo",
    text: "Cross-platform campus super-app providing dedicated Student and Doctor workspaces, smart attendance verification and a proxied AI study assistant.",
    bullets: [
      "Student workspace: courses, grades, timetables, quizzes & union activities",
      "Faculty workspace: lecture publishing, gradebooks, tasks & announcements",
      "QR scanner, GPS geofencing and camera-verified attendance flows",
      "Configurable server-side AI assistant proxy with full offline demo mode"
    ],
    stack: ["Flutter", "Dart", "Riverpod", "Dio", "QR & Geolocator", "REST API"],
    shots: ["hitu-1.jpg"],
    demoPath: "/demos/hitu-university-app/index.html"
  },
  {
    repo: "manwa3at-marketplace", title: "Manwa3at — Bilingual Multi-Vendor E-Commerce", track: "web",
    status: "15-Page Storefront + Admin Analytics",
    text: "Full RTL Arabic & English multi-seller marketplace featuring smart catalog filtering, cart/wishlist persistence and a vendor analytics dashboard.",
    bullets: [
      "Multi-vendor storefront with instant search, category filters & seller hubs",
      "Persistent cart, wishlist, recently viewed items & streamlined checkout",
      "Admin suite for order fulfillment, catalog management & Recharts KPIs",
      "Seamless Arabic RTL / English LTR and dark/light theme switching"
    ],
    stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Recharts"],
    shots: ["manwa3at-1.jpg", "manwa3at-2.jpg"],
    demoPath: "/demos/manwa3at-marketplace/index.html"
  },
  {
    repo: "neuroscan-pro", title: "NeuroScan PRO — Brain MRI Attention U-Net Studio", track: "ai",
    status: "Medical Imaging AI · Research App",
    text: "PyTorch Attention U-Net training and inference studio for Lower-Grade Glioma (LGG) FLAIR brain MRI segmentation across 110 TCGA cases with automated PDF reporting.",
    bullets: [
      "Custom Attention-Gated U-Net architecture implemented in PyTorch",
      "Interactive probability-threshold & mask-opacity inspection workflow",
      "Automated clinical-style PDF summary export (research & education use)"
    ],
    stack: ["Python", "PyTorch", "Attention U-Net", "Streamlit", "OpenCV"],
    shots: ["neuroscan-1.jpg", "neuroscan-2.jpg"],
    demoPath: "/demos/neuroscan-pro/index.html"
  }
];

export const PROJECT_FILTERS = [
  { id: "all", label: "All (8)" },
  { id: "ai", label: "AI & Vision (3)" },
  { id: "web", label: "Web Platforms (3)" },
  { id: "mobile", label: "Flutter & Full-Stack (2)" }
] as const;
