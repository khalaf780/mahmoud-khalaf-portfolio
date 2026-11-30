export type Project = {
  repo: string;
  title: string;
  track: "ai" | "mobile" | "web";
  status: string;
  text: string;
  bullets: string[];
  stack: string[];
  shots?: string[];
  demoPath?: string; // bundled interactive live demo served from /demos/<repo>/index.html
  featured?: boolean;
};

// Order = priority (flagship first).
export const PROJECTS: Project[] = [
  {
    repo: "nabd-masr-health-platform", title: "Nabd Masr: national digital healthcare platform", track: "web", featured: true,
    status: "Co-founder · working prototype",
    text: "A national-ID health ecosystem connecting patients, doctors, pharmacies, hospitals and the Ministry of Health. I co-architected the initiative and presented it to the Minister of Health.",
    bullets: [
      "Patient portal: health record, prescriptions, lab results, vitals, appointments",
      "Doctor portal: e-prescription, SOAP notes, referrals, test orders",
      "Pharmacy portal: dispensing with drug-interaction warnings and alternatives",
      "Hospital portal and a Ministry monitoring dashboard"
    ],
    stack: ["HTML", "Tailwind", "Chart.js", "JavaScript"],
    shots: ["nabd-patient.jpg", "nabd-doctor.jpg", "nabd-hospital.jpg", "nabd-pharmacy.jpg"],
    demoPath: "/demos/nabd-masr-health-platform/login.html"
  },
  {
    repo: "scamshield-ai", title: "ScamShield AI: scam and phishing detector", track: "ai", featured: true,
    status: "Working prototype",
    text: "Paste a message, a link or a screenshot and get a risk verdict. An offline rule engine runs in your browser; an optional server-side model adds a second opinion. No API key ever reaches the client.",
    bullets: [
      "Text, URL and image input (OCR in the browser)",
      "Rules for scam keywords, risky domains, leet-speak and fake-bank patterns",
      "Risk gauge and verdict breakdown",
      "Serverless AI endpoint with input validation and rate limiting"
    ],
    stack: ["React", "TypeScript", "Vite", "Tesseract.js", "Gemini", "Serverless"],
    shots: ["scamshield-1.jpg", "scamshield-2.jpg"],
    demoPath: "/demos/scamshield-ai/index.html"
  },
  {
    repo: "plant-disease-robustness-audit", title: "Plant-disease robustness audit (PyTorch research)", track: "ai", featured: true,
    status: "University research · complete",
    text: "A reproducible study of data leakage and background shortcuts in plant-disease classifiers on PlantVillage (38 classes), with an interactive web studio and a publication-style paper.",
    bullets: [
      "Leakage-free StratifiedGroupKFold versus random split",
      "Four CNNs plus an HOG/LBP SVM baseline, multiple seeds",
      "21 corruption conditions, held-out shifts and Grad-CAM",
      "Flask studio and an auto-built paper with 300-DPI figures"
    ],
    stack: ["Python", "PyTorch", "OpenCV", "scikit-learn", "Flask"],
    shots: ["plant-gradcam.jpg", "plant-leakage.jpg", "plant-heatmap.jpg"],
    demoPath: "/demos/plant-disease-robustness-audit/index.html"
  },
  {
    repo: "sallahly-home-services", title: "Sallahly: on-demand home-services platform", track: "web",
    status: "Working prototype",
    text: "A marketplace that connects customers with verified technicians for plumbing, electrical, AC and more, with three role-based portals.",
    bullets: [
      "Role-based sign-in with identity verification",
      "Requests with photo and GPS, live technician search, tracking and rating",
      "Technician dashboard with jobs, wallet and reviews",
      "Admin dashboard with live map and category manager"
    ],
    stack: ["HTML", "Tailwind", "JavaScript", "Firebase", "Leaflet", "Chart.js"],
    shots: ["sallahly-1.jpg", "sallahly-2.jpg"],
    demoPath: "/demos/sallahly-home-services/index.html"
  },
  {
    repo: "hitu-university-app", title: "University portal app (Flutter)", track: "mobile",
    status: "Working app · about 25 screens",
    text: "Student and doctor apps with a REST backend: grades, timetable, quizzes, tasks, announcements and an AI assistant. Runs in demo mode without any backend.",
    bullets: [
      "Student and doctor dashboards",
      "QR, GPS and camera attendance",
      "Grades, quizzes, tasks and announcements for doctors",
      "AI assistant behind a configurable proxy"
    ],
    stack: ["Flutter", "Dart", "Riverpod", "Dio", "REST"],
    shots: ["hitu-1.jpg"],
    demoPath: "/demos/hitu-university-app/index.html"
  },
  {
    repo: "mithaq-matchmaking", title: "Mithaq: matchmaking platform (Flutter + Node.js)", track: "mobile",
    status: "Full-stack · working backend",
    text: "TypeScript API with PostgreSQL and a bilingual Flutter client.",
    bullets: [
      "Email and Google sign-in, profiles and partner preferences",
      "Recommendation feed with like and match",
      "Real-time chat over WebSockets",
      "Moderation, admin panel and premium paywall"
    ],
    stack: ["Flutter", "Node.js", "TypeScript", "PostgreSQL", "Prisma", "Socket.io"],
    shots: ["mithaq-1.jpg", "mithaq-2.jpg"],
    demoPath: "/demos/mithaq-matchmaking/index.html"
  },
  {
    repo: "manwa3at-marketplace", title: "Manwa3at: multi-vendor marketplace", track: "web",
    status: "Frontend demo · about 15 pages",
    text: "A bilingual (Arabic RTL and English) multi-vendor storefront with an admin dashboard.",
    bullets: [
      "Catalog, smart search, filters and seller pages",
      "Cart, wishlist and checkout",
      "Admin analytics, products and orders",
      "Dark and light themes with full RTL support"
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind", "shadcn/ui"],
    shots: ["manwa3at-1.jpg", "manwa3at-2.jpg"],
    demoPath: "/demos/manwa3at-marketplace/index.html"
  },
  {
    repo: "neuroscan-pro", title: "NeuroScan PRO: brain MRI tumor segmentation", track: "ai",
    status: "Working app",
    text: "A Streamlit app that trains and runs an Attention U-Net on the LGG brain-MRI dataset and exports a PDF report. For research and education only.",
    bullets: ["Attention U-Net in PyTorch", "Train and inference workflow", "PDF report export"],
    stack: ["Python", "PyTorch", "Streamlit", "OpenCV"],
    shots: ["neuroscan-1.jpg", "neuroscan-2.jpg"],
    demoPath: "/demos/neuroscan-pro/index.html"
  },
  {
    repo: "ml-notebooks", title: "Machine-learning mini-projects", track: "ai",
    status: "Practice portfolio",
    text: "Applied ML exercises across classic and deep-learning models.",
    bullets: [
      "Titanic survival, telco churn, California housing with an interactive map",
      "MovieLens KNN recommender",
      "Face-detection app comparing Haar, DNN and MTCNN"
    ],
    stack: ["Python", "scikit-learn", "pandas", "OpenCV", "PyTorch"],
    shots: ["ml-1.jpg"]
  },
  {
    repo: "flutter-games-hub", title: "Flutter mini-games hub", track: "mobile",
    status: "Prototype",
    text: "A launcher with four casual games built with the Flame engine.",
    bullets: ["Tic-Tac-Toe, Snake, Ball and Maze", "Game launcher grid"],
    stack: ["Flutter", "Flame"],
    shots: ["games-live.jpg", "games.jpg"],
    demoPath: "/demos/flutter-games-hub/index.html"
  },
  {
    repo: "supermarket-management-java", title: "Supermarket management (Java Swing + MySQL)", track: "web",
    status: "Coursework · UI prototype",
    text: "Desktop Swing screens and a MySQL schema for a supermarket system.",
    bullets: ["Login, registration, home and company forms", "Relational schema for products, invoices and employees"],
    stack: ["Java", "Swing", "Maven", "MySQL"],
    shots: ["java-1.jpg"]
  },
  {
    repo: "dart-practice", title: "Dart practice", track: "mobile",
    status: "Learning exercises",
    text: "Streams, futures and OOP exercises from learning Dart.",
    bullets: ["Async and streams", "Classes, inheritance and encapsulation"],
    stack: ["Dart"],
    shots: ["dart-1.jpg"]
  }
];

export const PROJECT_FILTERS = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI / ML" },
  { id: "mobile", label: "Mobile" },
  { id: "web", label: "Web" }
] as const;
