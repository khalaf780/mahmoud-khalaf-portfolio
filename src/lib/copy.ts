// All visible copy lives here in two voices:
//   formal = executive international English for global recruiters & agencies
//   masry  = charismatic, punchy Egyptian Arabic (keeping institutional notices dignified)
export type Mode = "formal" | "masry";

type Pair = { formal: string; masry: string };

export const COPY = {
  "nav.work": { formal: "Video & Edit", masry: "الفيديو والمونتاج" },
  "nav.code": { formal: "Systems & AI", masry: "المشاريع" },
  "nav.journey": { formal: "Experience", masry: "الخبرة" },
  "nav.skills": { formal: "Skills & Stack", masry: "المهارات والأتوميشن" },
  "nav.contact": { formal: "Hire me", masry: "يلا نشتغل" },
  "mode.label": { formal: "Voice", masry: "الأسلوب" },
  "mode.formal": { formal: "Formal", masry: "Formal" },
  "mode.masry": { formal: "Masry", masry: "مصري" },

  "hero.title": {
    formal: "AI Filmmaking, Commercial Editing & Full-Stack AI Systems — Under One Roof.",
    masry: "إخراج بالـ AI، مونتاج يوقف السكرول، وأنظمة وأتوميشن يمشّوا الشغل لوحدهم."
  },
  "hero.sub": {
    formal:
      "Mahmoud Ahmed Khalaf — AI & Generative Video Engineer, Commercial Video Editor, ML Engineer and Full-Stack Developer in Cairo. Operating inside a 1,000-films/month production pipeline while shipping real software, PyTorch models and end-to-end automation.",
    masry:
      "أنا محمود خلف — مهندس ذكاء اصطناعي، مخرج ومونتير إعلانات AI، ومطور Full-Stack من القاهرة. من أول الفكرة وتثبيت الشخصيات والمونتاج على بريمير وكاب كات، لحد السيستم والأتوميشن اللي يمسكلك الصفحات ويرد ع العملاء بالثانية."
  },
  "hero.cta.reel": { formal: "Watch the showreel ▶", masry: "فرّجني الشغل التقيل ▶" },
  "hero.cta.code": { formal: "Explore live systems", masry: "خش ع المشاريع اللايف" },
  "hero.cta.hire": { formal: "Let's work together", masry: "يلا نبدأ شغل 🚀" },
  "hero.caption.1": {
    formal: "AI direction · Premiere Pro & CapCut Pro edit · Crisp sound.",
    masry: "إخراج AI + مونتاج بريمير وكاب كات متقفل بالملي."
  },
  "hero.caption.2": {
    formal: "Scroll-stopping hooks in second one. Conversion by the end.",
    masry: "أول ثانية تخطف العين.. وآخر ثانية تقفل البيعة."
  },
  "hero.caption.3": {
    formal: "Backed by PyTorch, Full-Stack code & smart automation.",
    masry: "وكود وأتوميشن يشيلوا عنك وجع الدماغ كله."
  },

  "work.title": { formal: "Selected Video & Editing Work", masry: "شغل الفيديو والمونتاج (دوس واتفرج)" },
  "work.sub": {
    formal: "Commercial studio spots, a US-market 9:16 multi-hook UGC campaign, photorealistic drama and 2D/3D animation — directed, generated and edited end to end.",
    masry: "إعلانات تجارية، حملة UGC للسوق الأمريكي بمقاس الموبايل 9:16، دراما واقعية وأنيميشن — كله إخراج وتوليد ومونتاج وتلوين وهندسة صوتية من الألف للياء."
  },
  "work.conf.title": { formal: "Confidential institutional preview", masry: "تنبيه رسمي — عرض خاص محمي بـ NDA" },
  "work.conf.body": {
    formal:
      "Films marked Confidential were produced at the Ministry of Awqaf AI Center. I am not authorized to publish or host downloadable files — full video files are intentionally excluded from public hosting and shown strictly via live screen-share during interviews.",
    masry:
      "الأعمال المعلّمة بـ Confidential تم إنتاجها داخل مركز الذكاء الاصطناعي بوزارة الأوقاف، وغير مصرّح بنشرها أو إتاحة تحميلها — ملفات الفيديو غير مرفوعة على الإنترنت نهائيًا والمشاهدة متاحة لايف في الإنترفيو فقط."
  },
  "work.nda.badge": { formal: "NDA · PRIVATE INSTITUTIONAL PRODUCTION", masry: "سري · إنتاج حكومي محمي بـ NDA" },
  "work.nda.heading": { formal: "Protected Ministry of Awqaf Production", masry: "عمل خاص بمركز الذكاء الاصطناعي بوزارة الأوقاف" },
  "work.nda.desc": {
    formal:
      "Full video files are intentionally removed from public hosting so they can never be downloaded or redistributed. Live playback is available strictly via screen-share during verified interviews.",
    masry:
      "تم إزالة ملفات الفيديو بالكامل من الاستضافة العامة لحمايتها ومنع أي تحميل أو إعادة نشر — المشاهدة متاحة لايف فقط أثناء المقابلات الرسمية (Screen-Share)."
  },
  "work.nda.cta": { formal: "Request live interview preview →", masry: "اطلب مشاهدة لايف في الإنترفيو ←" },
  "work.empty": { formal: "Pick a clip from the bin.", masry: "اختار فيديو من القايمة اللي جنبها." },

  "code.title": { formal: "Production Software & AI Systems", masry: "الأنظمة والمشاريع التقيلة (تصفية النهائي)" },
  "code.sub": {
    formal: "Curated flagship builds only — healthcare platforms, AI security tools, PyTorch research and full-stack apps. Every single card runs an interactive live demo.",
    masry: "شلنا أي مشاريع تدريب صغيرة وسبنالك التقيل بس — كل مشروع تحت إيدك بزرار يشغّلك الديمو لايف جوه الموقع فوراً."
  },
  "code.demo": { formal: "Launch live demo", masry: "شغّل الديمو لايف ⚡" },
  "code.source": { formal: "GitHub repo", masry: "الكود ع جيت هاب" },
  "code.shots": { formal: "Screenshots", masry: "لقطات من جوه" },

  "journey.title": { formal: "Experience & National Impact", masry: "الخبرة والمحطات التقيلة ع الأرض" },
  "skills.title": { formal: "Editing, AI, Code & Automation Stack", masry: "العدة والعتاد — مونتاج، AI، برمجة، وأتوميشن" },

  "contact.title": { formal: "Let's build or ship your next campaign", masry: "عندك بروجيكت تقيل؟ ارمي السلام وهنخلّصه" },
  "contact.sub": {
    formal: "Available for remote & part-time AI video editing, creative direction, ML engineering and automation — aligned with Europe (CET) and Gulf hours.",
    masry: "جاهز لشغل الريموت والبارت تايم: مونتاج وإعلانات AI، برمجة أنظمة، أو أتوميشن يمسكلك السوشيال ويرد ع العملاء — شغال بتوقيت أوروبا والخليج والرد فوري."
  },
  "contact.name": { formal: "Your name", masry: "اسمك الكريم" },
  "contact.email": { formal: "Your email", masry: "إيميلك" },
  "contact.topic": { formal: "What are we building?", masry: "محتاج نشتغل على إيه؟" },
  "contact.message": { formal: "Project details", masry: "احكيلي التفاصيل باختصار" },
  "contact.send": { formal: "Send message", masry: "ابعت الرسالة 🚀" },
  "contact.sending": { formal: "Sending…", masry: "ثانية بتطير…" },
  "contact.ok": { formal: "Message received — I will get back to you shortly.", masry: "وصلت يا كبير! هرد عليك قبل ما كوباية الشاي تبرد." },
  "contact.fail": { formal: "Could not send right now. Reach me directly at:", masry: "السيرفر بياخد نفسه، ابعتلي ع الإيميل ده علطول:" },
  "contact.limit": { formal: "Rate limit reached from this device. Try again in an hour.", masry: "بعتّ كتير ورا بعض يا نجم! استنى شوية وجرب تاني." },

  "guest.title": { formal: "Guestbook", masry: "كلمة حلوة في سجل الزوار" },
  "guest.sub": {
    formal: "Drop a quick note. Entries go live right after moderation.",
    masry: "سيب بصمتك بكلمة لطيفة — بتظهر أول ما أوافق عليها عشان نمنع السبام."
  },
  "guest.name": { formal: "Name", masry: "اسمك" },
  "guest.message": { formal: "Your note (up to 280 chars)", masry: "كلمتك (لحد 280 حرف)" },
  "guest.send": { formal: "Sign guestbook", masry: "امضي هنا ✍️" },
  "guest.ok": { formal: "Thanks! Queued for approval.", masry: "تسلم إيدك! هتظهر أول ما أراجعها." },
  "guest.empty": { formal: "Be the first to leave a note.", masry: "لسه محدش مضى.. قص الشريط أنت!" },

  "footer.line": {
    formal: "Engineered & edited in Cairo · Mahmoud Ahmed Khalaf.",
    masry: "متقفل كود ومونتاج في القاهرة بكوباية شاي تقيلة · محمود أحمد خلف."
  },
  "footer.top": { formal: "Back to top ↑", masry: "اطلع فوق ↑" },

  "nf.title": { formal: "Page not found", masry: "الصفحة دي خدت إجازة ومرجعتش" },
  "nf.body": { formal: "That URL doesn't exist or moved.", masry: "اللينك ده مش موجود يا هندسة، ارجع للصفحة الرئيسية." },
  "nf.back": { formal: "Back home", masry: "ارجع الرئيسية" },

  "toast.konami": { formal: "Studio turbo mode unlocked. Respect for testing keyboard shortcuts.", masry: "فتحت الشفرة السرية يا صايع! مفيش حاجة اتغيرت بس انت برنس." },
  "loading": { formal: "Loading…", masry: "بنحضّر الشغل…" }
} satisfies Record<string, Pair>;

export type CopyKey = keyof typeof COPY;

export function t(key: CopyKey, mode: Mode): string {
  return COPY[key][mode];
}
