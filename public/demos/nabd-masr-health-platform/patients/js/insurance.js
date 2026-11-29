const insuranceTypes = [
  {
    key: "government",
    title: "التأمين الحكومي",
    color: "blue",
    icon: "🏛️",
    badge: "🟦",
    description: "يشمل موظفي الجهاز الإداري للدولة والقطاع العام والمتقاعدين",
    subCategories: [
      { id: "gov-employee",       label: "موظف حكومي" },
      { id: "gov-pensioner",      label: "متقاعد حكومي" },
      { id: "gov-family",         label: "أفراد أسرة موظف/متقاعد" },
      { id: "gov-old-student",    label: "طالب سابق في مدارس حكومية" },
      { id: "gov-public-sector",  label: "عامل بالقطاع العام" },
      { id: "gov-contracted",     label: "عامل بالقطاع الخاص المتعاقد" },
    ]
  },
  {
    key: "universal",
    title: "التأمين الصحي الشامل",
    color: "emerald",
    icon: "🩺",
    badge: "🟩",
    description: "النظام الجديد الذي يغطي جميع المواطنين في المحافظات المطبقة",
    subCategories: [
      { id: "univ-citizen",       label: "مواطن مسجل في المحافظة المطبقة" },
      { id: "univ-newborn",       label: "مولود جديد" },
      { id: "univ-poor",          label: "غير قادر (تغطية الدولة)" },
      { id: "univ-informal",      label: "عامل غير منتظم (يومية – سائق – صياد)" },
      { id: "univ-freelancer",    label: "حرفي / مهني حر (طبيب – محامي – مهندس – تاجر)" },
      { id: "univ-small-business",label: "صاحب منشأة صغيرة" },
    ]
  },
  {
    key: "private",
    title: "التأمين الخاص",
    color: "amber",
    icon: "💳",
    badge: "🟨",
    description: "تغطية من شركات التأمين الخاصة – فردي أو جماعي",
    subCategories: [
      { id: "priv-corporate",     label: "موظف شركة كبرى (بنوك – بترول – اتصالات)" },
      { id: "priv-group",         label: "تأمين جماعي من جهة العمل" },
      { id: "priv-individual",    label: "تأمين فردي" },
      { id: "priv-vip",           label: "تغطية VIP (مستشفيات خاصة – تغطية 100%)" },
    ]
  },
  {
    key: "none",
    title: "غير مؤمن",
    color: "rose",
    icon: "🚫",
    badge: "🟥",
    description: "لا يوجد تأمين صحي حالياً",
    subCategories: [
      { id: "none-unemployed",    label: "عاطل غير مسجل" },
      { id: "none-informal",      label: "عامل غير منتظم غير مسجل" },
      { id: "none-not-registered",label: "غير مسجل في النظام الشامل" },
      { id: "none-foreigner",     label: "مقيم أجنبي بدون تأمين" },
      { id: "none-expired",       label: "تأمين سابق منتهي الصلاحية" },
    ]
  }
];

// متغيرات الحالة
let currentType = null;
let currentSub = null;

// دالة الرجوع للصفحة السابقة
function goBack() {
  window.history.back();
}

function renderInsuranceCards() {
  const container = document.getElementById("insuranceTypesContainer");
  container.innerHTML = "";

  insuranceTypes.forEach(type => {
    const card = document.createElement("div");
    card.className = `insurance-card bg-white rounded-xl p-6 cursor-pointer hover:shadow-xl`;
    card.dataset.key = type.key;

    card.innerHTML = `
      <div class="flex items-start gap-5">
        <div class="text-5xl flex-shrink-0">${type.icon}</div>
        <div class="flex-1">
          <div class="flex items-center gap-3 mb-2">
            <h3 class="text-xl font-bold text-slate-800">${type.title}</h3>
            <span class="text-2xl">${type.badge}</span>
          </div>
          <p class="text-slate-600 text-sm leading-relaxed">${type.description}</p>
        </div>
      </div>
    `;

    card.addEventListener("click", () => selectInsuranceType(type));
    container.appendChild(card);
  });
}

function selectInsuranceType(type) {
  currentType = type;
  currentSub = null;

  document.querySelectorAll(".insurance-card").forEach(el => {
    el.classList.remove("active");
  });
  document.querySelector(`.insurance-card[data-key="${type.key}"]`).classList.add("active");

  document.getElementById("detailsTitle").innerHTML = `
    <span class="text-3xl mr-3">${type.badge}</span>
    فئات ${type.title}
  `;

  const subContainer = document.getElementById("subCategoriesContainer");
  subContainer.innerHTML = "";

  type.subCategories.forEach(sub => {
    const item = document.createElement("div");
    item.className = "sub-item bg-slate-50 border border-slate-200 rounded-lg p-5 cursor-pointer";
    item.dataset.id = sub.id;
    item.innerHTML = `
      <div class="flex items-center gap-4">
        <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-xl font-bold text-blue-700">
          ${sub.label.charAt(0)}
        </div>
        <div class="font-medium text-slate-800 text-lg">${sub.label}</div>
      </div>
    `;

    item.addEventListener("click", () => selectSubCategory(sub, item));
    subContainer.appendChild(item);
  });

  document.getElementById("detailsSection").classList.remove("hidden");
  document.getElementById("confirmSelectionBtn").disabled = true;
}

function selectSubCategory(sub, element) {
  currentSub = sub;

  document.querySelectorAll(".sub-item").forEach(el => el.classList.remove("selected"));
  element.classList.add("selected");

  document.getElementById("confirmSelectionBtn").disabled = false;
}

// أحداث الأزرار
document.addEventListener("DOMContentLoaded", () => {
  renderInsuranceCards();

  document.getElementById("backToTypesBtn")?.addEventListener("click", () => {
    document.getElementById("detailsSection").classList.add("hidden");
    currentType = null;
    currentSub = null;
  });

  document.getElementById("confirmSelectionBtn")?.addEventListener("click", () => {
    if (!currentType || !currentSub) return;

    document.getElementById("modalInsuranceName").textContent =
      `${currentType.title} – ${currentSub.label}`;

    document.getElementById("confirmModal").classList.remove("hidden");
  });

  document.getElementById("cancelModalBtn")?.addEventListener("click", () => {
    document.getElementById("confirmModal").classList.add("hidden");
  });

  document.getElementById("saveModalBtn")?.addEventListener("click", async () => {
    document.getElementById("confirmModal").classList.add("hidden");
    document.getElementById("loadingOverlay").classList.remove("hidden");

    await new Promise(r => setTimeout(r, 1400));

    document.getElementById("loadingOverlay").classList.add("hidden");

    const toast = document.getElementById("toast");
    toast.classList.remove("hidden");
    setTimeout(() => toast.classList.add("hidden"), 4200);

    console.log("تم اختيار:", {
      type: currentType.key,
      sub: currentSub.id,
      label: currentSub.label
    });
  });

  setTimeout(() => {
    const initialOverlay = document.getElementById("initialLoadingOverlay");
    if (initialOverlay) initialOverlay.classList.add("hidden");
  }, 3000);
});