export const EXPERIENCE = [
  {
    role: "AI & Generative AI Video Engineer · Video Editor",
    org: "Artificial Intelligence Center, Ministry of Awqaf",
    when: "Oct 2026 – Present",
    place: "Cairo",
    points: [
      "Direct, generate and edit end-to-end AI video productions across commercial, cinematic drama, 2D/3D animation and documentary formats — handling character locking, Arabic lip-sync, Premiere Pro editing, color match and sound design.",
      "Operate inside a 5-track high-volume studio pipeline targeting 1,000+ AI films per month alongside ~40 specialists (scaling to 150).",
      "Presented the live GenAI video & post-production workflow before Egypt's Prime Minister, the Minister of Awqaf and 5 Cabinet Ministers at the official inauguration (Nov 2026)."
    ]
  },
  {
    role: "Co-Creator & AI Project Lead",
    org: "Nabd Masr — AI Healthcare Initiative (Ministry of Health & Cabinet EDF)",
    when: "Mar 2026 – Present",
    place: "Cairo",
    points: [
      "Co-architected a national-ID smart healthcare ecosystem sponsored by the Cabinet's Education Development Fund with a 3-engineer founding team.",
      "Presented the platform architecture to Egypt's Minister of Health & Population and senior deputies, earning an immediate ministerial directive for technical follow-up."
    ]
  },
  {
    role: "Machine Learning Engineer",
    org: "Digital Egypt Pioneers Initiative (DEPI) — Microsoft Azure Track",
    when: "Nov 2025 – Present",
    place: "Egypt",
    points: [
      "Train, benchmark and deploy PyTorch deep-learning, computer-vision and NLP pipelines using Microsoft Azure MLOps workflows."
    ]
  },
  {
    role: "Director of Operations",
    org: "Enactus HITU",
    when: "Oct 2025 – Present",
    place: "Cairo",
    points: [
      "Lead operational execution, cross-team workflows and milestone delivery for technology and social-impact ventures."
    ]
  }
];

export type BiService = { title: { formal: string; masry: string }; text: { formal: string; masry: string } };
export type BiSkillGroup = { group: { formal: string; masry: string }; items: string[] };

export const SERVICES: BiService[] = [
  {
    title: { formal: "Commercial Video Editing & Post-Production", masry: "مونتاج إعلانات احترافي وتقفيل بوست برودكشن" },
    text: {
      formal: "High-retention editing in Adobe Premiere Pro, CapCut Pro & After Effects: multi-hook A/B/C ad cuts (9:16 & 16:9), dynamic captions, speed ramps, color matching, sound design and automated FFmpeg delivery.",
      masry: "مونتاج يخطف العين على Premiere Pro وCapCut Pro وAfter Effects: تقطيع إعلانات سوشيال وUGC بـ 3 هوكات، كابشنز متحركة، تظبيط ألوان، هندسة صوتية، وريندر أوتوماتيك بـ FFmpeg."
    }
  },
  {
    title: { formal: "Generative AI Video & Character Direction", masry: "إخراج وتوليد فيديوهات وإعلانات بالـ AI" },
    text: {
      formal: "End-to-end AI commercials, US/global UGC ads, photorealistic drama with accurate Arabic/English lip-sync, and 2D/3D animation with strict product and character consistency across shots.",
      masry: "إعلانات منتجات، فيديوهات UGC للسوق الأجنبي والعربي، ودراما واقعية وأنيميشن 3D/2D مع تثبيت ملامح الشخصية والمنتج 100% وحركة شفايف مظبوطة بالملي."
    }
  },
  {
    title: { formal: "AI Automation & Social Media Operations", masry: "أتوميشن ذكي وإدارة سوشيال ميديا ورد ع العملاء" },
    text: {
      formal: "Workflow automation (n8n / Make / custom scripts), AI customer-reply bots for WhatsApp, Messenger & Instagram, multi-page content scheduling, and automated video/lead pipelines.",
      masry: "بربطلك الشغل كله ببعضه: بوتات ذكية ترد على العملاء فوراً (واتساب / ماسنجر / إنستجرام)، إدارة وجدولة كل صفحات السوشيال ميديا، وأتوميشن يوفّر وقت فريق كامل."
    }
  },
  {
    title: { formal: "Full-Stack Web & Flutter Mobile Apps", masry: "برمجة مواقع وتطبيقات موبايل Full-Stack" },
    text: {
      formal: "Production Next.js, React, Node.js and Flutter apps backed by PostgreSQL, Supabase (RLS) or Firebase — built clean, fast and mobile-first.",
      masry: "بناء مواقع Next.js وReact وتطبيقات موبايل Flutter مربوطة بباك إند وداتابيز متأمنة (Supabase / PostgreSQL / Firebase) جاهزة للشغل الحقيقي."
    }
  },
  {
    title: { formal: "Applied Machine Learning & Computer Vision", masry: "نماذج ذكاء اصطناعي ورؤية حاسوب (PyTorch)" },
    text: {
      formal: "Custom PyTorch models for image classification, medical/industrial segmentation, OCR threat detection and Azure MLOps deployment.",
      masry: "تدريب وتقييم نماذج Deep Learning وComputer Vision بـ PyTorch لحل مشاكل حقيقية مع ربطها بواجهات ويب شغالة."
    }
  },
  {
    title: { formal: "High-Volume GenAI Studio Pipelines", masry: "بناء خطوط إنتاج محتوى وفيديو بكميات ضخمة" },
    text: {
      formal: "Turn chaotic creative work into a repeatable factory: prompt systems, reference sheets, QA gates, XML timelines and scripted batch rendering.",
      masry: "تحويل الشغل اليدوي المرهق لخط إنتاج سريع ومنظم: نظام برومبتات، Reference Sheets، فحص جودة، وتجميع فيديوهات أوتوماتيك بالسكريبتات."
    }
  }
];

export const SKILL_GROUPS: BiSkillGroup[] = [
  {
    group: { formal: "Video Editing & Post-Production", masry: "المونتاج والبوست برودكشن" },
    items: [
      "Adobe Premiere Pro",
      "CapCut Pro",
      "After Effects (Motion & Compositing)",
      "Paid-Social & UGC Ad Editing (9:16 / 16:9)",
      "Multi-Hook A/B/C Retention Cuts",
      "Dynamic Subtitles & Kinetic Typography",
      "Color Grading & Shot Matching",
      "Sound Design, SFX & Loudness (-16 LUFS)",
      "FCP7 XML Timelines",
      "Scripted FFmpeg Batch Rendering"
    ]
  },
  {
    group: { formal: "Generative AI Filmmaking", masry: "توليد وإخراج الفيديو بالـ AI" },
    items: [
      "Google Flow (Nano Banana Pro · Omni Flash · Veo)",
      "Seedance 2.0 (Dola AI)",
      "Higgsfield & Kling",
      "5-View Character & Product Reference Locking",
      "ElevenLabs & Lahajati (AI Voiceover)",
      "Arabic & English Lip-Sync",
      "Photorealistic Drama · 3D Pixar · 2D · Whiteboard",
      "ChatGPT Plus (Scripts & Storyboards)"
    ]
  },
  {
    group: { formal: "Automation & Social Media Ops", masry: "الأتوميشن وإدارة السوشيال والرد الآلي" },
    items: [
      "n8n & Make Workflow Automation",
      "AI Customer-Reply Bots (WhatsApp · IG · Messenger)",
      "Multi-Page Social Media Management",
      "Content Scheduling & Publishing Pipelines",
      "Lead Capture & CRM Webhooks",
      "Automated PowerShell & Python Pipelines"
    ]
  },
  {
    group: { formal: "AI, ML & Full-Stack Engineering", masry: "البرمجة والذكاء الاصطناعي والباك إند" },
    items: [
      "Python & PyTorch",
      "Computer Vision & OpenCV",
      "NLP & OCR (Tesseract / Gemini)",
      "Microsoft Azure MLOps",
      "Next.js 15 & React 19",
      "TypeScript & Node.js / Express",
      "Flutter & Dart",
      "Supabase (Postgres RLS) & Prisma",
      "Firebase & Socket.io",
      "Playwright & Vitest"
    ]
  }
];

export const CREDENTIALS = [
  { t: "B.Sc. in Artificial Intelligence", s: "Helwan International Technological University (HITU) · 2023 – 2027 (Expected)" },
  { t: "President of the Student Union — HITU", s: "Elected Jul 2026 · Previously Vice President & Assistant Secretary" },
  { t: "Live AI Workflow Presentation to Egypt's Prime Minister", s: "Presented before the Prime Minister & 5 Cabinet Ministers · Nov 2026" },
  { t: "Ministerial Technical Follow-Up Directive", s: "Ministry of Health & Population (Nabd Masr) · Mar 2026" },
  { t: "5-Day Gen AI Intensive Course", s: "Google & Kaggle" },
  { t: "Machine Learning & Azure MLOps Track", s: "Digital Egypt Pioneers Initiative (DEPI) · IEEE CUSB ML Workshop" }
];

export const CONTACT = {
  email: "mahmoudahmedkhalaf123@gmail.com",
  phone: "+20 112 946 4914",
  whatsapp: "https://wa.me/201129464914",
  linkedin: "https://www.linkedin.com/in/mahmoudakhalaf"
};
