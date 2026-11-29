/**
 * ملف DispenseDrugs.js
 * يتضمن نظام تحذير التفاعلات الدوائية (DDI) واقتراح البدائل
 */

// 1. قاعدة بيانات للتفاعلات الدوائية الخطيرة (DDI)
const drugInteractions = {
    'Warfarin 5mg': ['Aspirin Protect 81mg', 'Ibuprofen'],
    'Sildenafil': ['Nitrates']
};

// 2. قاعدة بيانات للبدائل والمثائل
const drugAlternatives = {
    'Panadol Advance 500mg': ['Abimol 500mg', 'Paramol 500mg', 'Cetal 500mg'],
    'Augmentin 1g': ['Hibiotic 1g', 'Megamox 1g', 'Clavimox 1g']
};

// 3. قاعدة بيانات وهمية للروشتات (فيها مريض بياخد أسبرين ومكتوبله وارفارين!)
const pendingPrescriptions = {
    '29001010100011': {
        doctor: 'د. هدى عبد الله',
        patient: 'أحمد محمود سليمان',
        date: 'اليوم، 10:30 صباحاً',
        historyMeds: ['Aspirin Protect 81mg', 'Concor 5mg'], // أدوية مسجلة في ملفه
        meds: [
            { id: 'm1', name: 'Warfarin 5mg', dosage: 'قرص يومياً' },
            { id: 'm2', name: 'Panadol Advance 500mg', dosage: 'قرص كل 8 ساعات عند اللزوم' },
            { id: 'm3', name: 'Augmentin 1g', dosage: 'قرص كل 12 ساعة لمدة 5 أيام' }
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const detailsSection = document.getElementById('prescription-details');
    const warningsContainer = document.getElementById('ddi-warnings');
    const medsList = document.getElementById('rx-meds');

    searchBtn.addEventListener('click', () => {
        const query = searchInput.value.trim();
        const rx = pendingPrescriptions[query];

        if (!rx) {
            alert('لا توجد روشتات صالحة للصرف مطابقة لهذا الرقم.');
            detailsSection.classList.add('hidden');
            return;
        }

        // تعبئة البيانات الأساسية
        document.getElementById('rx-doctor').innerText = rx.doctor;
        document.getElementById('rx-patient').innerText = rx.patient;
        document.getElementById('rx-date').innerText = rx.date;

        // 1. فحص التفاعلات الدوائية (DDI Check)
        warningsContainer.innerHTML = '';
        let hasWarning = false;

        rx.meds.forEach(med => {
            if (drugInteractions[med.name]) {
                drugInteractions[med.name].forEach(interactingDrug => {
                    if (rx.historyMeds.includes(interactingDrug)) {
                        hasWarning = true;
                        warningsContainer.innerHTML += `
                            <div class="bg-rose-100 border border-rose-300 text-rose-800 p-4 rounded-xl flex items-start gap-3 shadow-sm">
                                <svg class="w-6 h-6 shrink-0 text-rose-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                                <div>
                                    <p class="font-bold text-base">تحذير تفاعل دوائي خطير (DDI)!</p>
                                    <p class="text-sm mt-1">الدواء الموصوف <span class="font-bold font-mono" dir="ltr">${med.name}</span> يتعارض مع <span class="font-bold font-mono" dir="ltr">${interactingDrug}</span> الموجود مسبقاً في السجل الطبي للمريض. يرجى مراجعة الطبيب المعالج فوراً.</p>
                                </div>
                            </div>
                        `;
                    }
                });
            }
        });

        // 2. رسم قائمة الأدوية وزر البدائل
        medsList.innerHTML = rx.meds.map(med => {
            const hasAlts = drugAlternatives[med.name] !== undefined;
            const altsBtn = hasAlts 
                ? `<button type="button" onclick="showAlternatives('${med.id}', '${med.name}')" class="text-xs bg-slate-200 hover:bg-slate-300 text-slate-700 px-3 py-1.5 rounded transition font-bold mt-2 sm:mt-0">ناقص؟ اعرض البدائل</button>` 
                : '';

            return `
                <li id="med-row-${med.id}" class="flex flex-col sm:flex-row justify-between sm:items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div>
                        <span class="font-bold text-slate-800 font-mono text-lg block" dir="ltr" id="med-name-${med.id}">${med.name}</span>
                        <span class="text-sm text-slate-500 bg-white px-3 py-1 rounded shadow-sm inline-block mt-2 border border-slate-100">${med.dosage}</span>
                    </div>
                    <div id="med-action-${med.id}">
                        ${altsBtn}
                    </div>
                </li>
            `;
        }).join('');

        detailsSection.classList.remove('hidden');
    });

    // دالة عرض البدائل
    window.showAlternatives = function(medId, originalName) {
        const alts = drugAlternatives[originalName];
        if (!alts) return;

        const actionDiv = document.getElementById(`med-action-${medId}`);
        const nameSpan = document.getElementById(`med-name-${medId}`);
        
        let selectHtml = `<select onchange="applyAlternative('${medId}', this.value, '${originalName}')" class="border border-teal-300 text-teal-800 rounded px-2 py-1.5 text-sm font-bold bg-teal-50 outline-none">`;
        selectHtml += `<option value="">-- اختر بديلاً --</option>`;
        alts.forEach(alt => selectHtml += `<option value="${alt}">${alt}</option>`);
        selectHtml += `</select>`;

        actionDiv.innerHTML = selectHtml;
    };

    // دالة تطبيق البديل المختار
    window.applyAlternative = function(medId, selectedAlt, originalName) {
        if (!selectedAlt) return;
        
        const actionDiv = document.getElementById(`med-action-${medId}`);
        const nameSpan = document.getElementById(`med-name-${medId}`);
        const row = document.getElementById(`med-row-${medId}`);

        nameSpan.innerText = selectedAlt;
        row.classList.replace('bg-slate-50', 'bg-teal-50');
        row.classList.replace('border-slate-200', 'border-teal-200');

        actionDiv.innerHTML = `<span class="text-xs bg-teal-200 text-teal-800 px-2 py-1 rounded font-bold">بديل معتمد لـ ${originalName} (سيتم إشعار الطبيب)</span>`;
    };

    // تأكيد الصرف
    document.getElementById('dispense-btn').addEventListener('click', () => {
        if (typeof showSystemMessage === 'function') {
            showSystemMessage(
                'تم صرف الروشتة وتحديث السجل',
                'تم صرف الأدوية بنجاح وتسجيلها في ملف المريض. تم إرسال إشعارات للطبيب بالبدائل التي تم صرفها (إن وجدت).',
                'PharmacyDashboard.html'
            );
        }
    });
});