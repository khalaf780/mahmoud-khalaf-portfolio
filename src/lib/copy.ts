// All visible copy lives here in two voices.
//   formal = recruiter-safe English
//   masry  = Egyptian Arabic microcopy (jokes stay out of the Awqaf / confidential sections on purpose)
export type Mode = "formal" | "masry";

type Pair = { formal: string; masry: string };

export const COPY = {
  "nav.work": { formal: "Work", masry: "الشغل" },
  "nav.code": { formal: "Code", masry: "الكود" },
  "nav.journey": { formal: "Experience", masry: "الخبرة" },
  "nav.skills": { formal: "Skills", masry: "المهارات" },
  "nav.contact": { formal: "Hire me", masry: "وظّفني" },
  "mode.label": { formal: "Voice", masry: "الصوت" },
  "mode.formal": { formal: "Formal", masry: "رسمي" },
  "mode.masry": { formal: "Masry", masry: "مصري" },

  "hero.title": {
    formal: "I make AI video, and I write the software that makes it repeatable.",
    masry: "بعمل فيديوهات بالـAI، وبكتب الكود اللي يخلّيها تتكرر من غير وجع دماغ."
  },
  "hero.sub": {
    formal:
      "Mahmoud Ahmed Khalaf. AI and generative-video engineer, machine-learning engineer and full-stack developer in Cairo. Currently building a 1,000-films-a-month pipeline at the Ministry of Awqaf AI Center.",
    masry:
      "محمود أحمد خلف. مهندس ذكاء اصطناعي وفيديو من القاهرة. شغال دلوقتي على خط إنتاج ألف فيلم في الشهر. أيوه ألف. لأ، مش غلطة مطبعية."
  },
  "hero.cta.reel": { formal: "Watch the reel", masry: "شغّل الشريط يا باشا" },
  "hero.cta.code": { formal: "Read the code", masry: "ورّيني الكود" },
  "hero.cta.hire": { formal: "Hire me", masry: "وظّفني قبل ما حد يلحق" },
  "hero.caption.1": { formal: "AI footage. AI voice. Real deadlines.", masry: "فيديو AI. صوت AI. والمعاد حقيقي جدًا." },
  "hero.caption.2": { formal: "Hooks land in the first second.", masry: "الهوك لازم يجيب حقه في أول ثانية." },
  "hero.caption.3": { formal: "Then I write the tests.", masry: "وبعدين أكتب التيستات… كأني مش بحب المفاجآت." },

  "work.title": { formal: "Selected work", masry: "الشغل من غير واسطة" },
  "work.sub": {
    formal: "Press play. Commercial ads, a US-market UGC ad set, and institutional films.",
    masry: "دوس بلاي. إعلانات، وإعلان أمريكاني، وأفلام مؤسسية. من غير مقدمات."
  },
  "work.conf.title": { formal: "Confidential films", masry: "أفلام سرية" },
  "work.conf.body": {
    formal:
      "Films marked Confidential were produced at the Ministry of Awqaf AI Center. They are shown for viewing only. I am not authorized to publish them. Please do not download, record, re-upload or share them.",
    masry:
      "الأفلام اللي عليها علامة سرّي اتعملت في مركز الذكاء الاصطناعي بوزارة الأوقاف، ومتاحة للمشاهدة بس. أنا مش مصرّح لي بنشرها، فياريت من غير تحميل أو تسجيل أو إعادة رفع. ده شغل رسمي مش ميم."
  },
  "work.empty": { formal: "Pick a clip from the bin.", masry: "اختار كليب من اللي على الشمال." },

  "code.title": { formal: "Engineering", masry: "الكود" },
  "code.sub": {
    formal: "Real repositories with live demos you can click through. Stats come straight from GitHub.",
    masry: "ريبوهات حقيقية ودِيمو تدوس عليه وتجرّب. والأرقام جاية من جيت هاب على طول."
  },
  "code.demo": { formal: "Try the live demo", masry: "جرّب الدِيمو" },
  "code.source": { formal: "View source", masry: "افتح الكود" },
  "code.demo.soon": { formal: "Demo deploying soon", masry: "الدِيمو لسه بيتجهز" },
  "code.shots": { formal: "Screenshots", masry: "صور" },

  "journey.title": { formal: "Experience", masry: "الخبرة (من غير تكبير)" },
  "skills.title": { formal: "Skills and credentials", masry: "المهارات والشهادات" },

  "contact.title": { formal: "Let's build something", masry: "كلمني. الرد أسرع من الدليفري." },
  "contact.sub": {
    formal: "Tell me what you are building. I work with Barcelona and Gulf time zones.",
    masry: "قولي بتبني إيه. بشتغل بتوقيت برشلونة والخليج من غير ما أنام على الكيبورد."
  },
  "contact.name": { formal: "Your name", masry: "اسمك" },
  "contact.email": { formal: "Your email", masry: "إيميلك" },
  "contact.topic": { formal: "What do you need?", masry: "محتاج إيه؟" },
  "contact.message": { formal: "Message", masry: "الرسالة" },
  "contact.send": { formal: "Send message", masry: "ابعت" },
  "contact.sending": { formal: "Sending…", masry: "جاري الإرسال…" },
  "contact.ok": { formal: "Message received. I will reply soon.", masry: "وصلت يا هندسة! هرد قبل ما الشاي يبرد." },
  "contact.fail": { formal: "Could not send. Email me directly instead:", masry: "حصلت مشكلة في الإرسال. ابعتلي إيميل على طول:" },
  "contact.limit": { formal: "Too many messages from this device. Try again in an hour.", masry: "مرسلتش كتير؟ استنى ساعة وجرّب تاني." },

  "guest.title": { formal: "Guestbook", masry: "سجل الزوار" },
  "guest.sub": {
    formal: "Say hi. Entries appear after I approve them.",
    masry: "اكتب كلمة. بتظهر بعد ما أراجعها، عشان مفيش حد يكتب إعلانات."
  },
  "guest.name": { formal: "Name", masry: "الاسم" },
  "guest.message": { formal: "Your message (280 characters)", masry: "كلمتك (280 حرف)" },
  "guest.send": { formal: "Sign the guestbook", masry: "وقّع" },
  "guest.ok": { formal: "Thanks! Waiting for approval.", masry: "شكرًا! بانتظار الموافقة." },
  "guest.empty": { formal: "Be the first to sign.", masry: "كن أول واحد يوقّع." },

  "footer.line": {
    formal: "Built in Cairo with tea and too many open tabs.",
    masry: "اتعمل في القاهرة بالشاي بلبن ومعاه 40 تاب مفتوحين."
  },
  "footer.top": { formal: "Back to top", masry: "فوق" },

  "nf.title": { formal: "Page not found", masry: "الصفحة دي راحت مشوار ومرجعتش" },
  "nf.body": { formal: "The link is wrong or the page moved.", masry: "اللينك غلط أو الصفحة اتنقلت. ارجع للرئيسية يا ريس." },
  "nf.back": { formal: "Back to the homepage", masry: "الرئيسية" },

  "toast.konami": { formal: "Koshary mode unlocked. Nothing changed. You are still great.", masry: "وضع الكشري اتفعّل. مفيش حاجة اتغيرت. بس أنت جامد." },
  "loading": { formal: "Loading…", masry: "ثانية، بنسخّن الكارت…" }
} satisfies Record<string, Pair>;

export type CopyKey = keyof typeof COPY;

export function t(key: CopyKey, mode: Mode): string {
  return COPY[key][mode];
}
