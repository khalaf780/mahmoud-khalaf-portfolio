/**
 * ملف RefillRequests.js
 * يعرض المرضى المزمنين ويتيح تجديد روشتاتهم بضغطة زر
 */

const chronicPatients = [
    {
        id: 101,
        name: 'أحمد محمود سليمان',
        nid: '29001010100011',
        disease: 'السكري - النوع الأول',
        medications: ['Mixtard 30 HM', 'Glucophage 500mg'],
        lastRefill: '15 سبتمبر 2026',
        status: 'يحتاج تجديد'
    },
    {
        id: 102,
        name: 'سارة عبد الرحمن',
        nid: '28501010100022',
        disease: 'ارتفاع ضغط الدم',
        medications: ['Concor 5mg', 'Aspirin Protect 81mg'],
        lastRefill: '10 أغسطس 2026',
        status: 'يحتاج تجديد'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('refill-list');

    function renderList() {
        list.innerHTML = chronicPatients.map(p => `
            <div class="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 hover:shadow-md transition relative overflow-hidden" id="card-${p.id}">
                <div class="absolute top-0 right-0 w-2 h-full bg-amber-400"></div>
                <div class="flex justify-between items-start mb-4 pl-4">
                    <div>
                        <h3 class="font-bold text-xl text-slate-800 mb-1">${p.name}</h3>
                        <p class="text-xs font-mono text-slate-500">${p.nid}</p>
                    </div>
                    <span class="bg-rose-100 text-rose-700 text-xs font-bold px-2 py-1 rounded">${p.disease}</span>
                </div>
                <div class="bg-slate-50 p-3 rounded-xl mb-4 text-sm font-bold text-slate-700 border border-slate-100">
                    <ul class="list-disc list-inside px-2 space-y-1">
                        ${p.medications.map(med => `<li>${med}</li>`).join('')}
                    </ul>
                </div>
                <div class="flex flex-col sm:flex-row gap-3">
                    <select id="months-${p.id}" class="border border-slate-300 rounded-lg px-3 py-2 outline-none focus:border-emerald-500 text-sm font-bold bg-white">
                        <option value="1">تجديد لشهر واحد</option>
                        <option value="3" selected>تجديد لـ 3 شهور</option>
                        <option value="6">تجديد لـ 6 شهور</option>
                    </select>
                    <button onclick="approveRefill(${p.id})" class="flex-grow bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-lg transition shadow-sm">
                        اعتماد وتجديد
                    </button>
                </div>
            </div>
        `).join('');
    }

    renderList();

    // دالة التجديد
    window.approveRefill = function(id) {
        const months = document.getElementById(`months-${id}`).value;
        const card = document.getElementById(`card-${id}`);
        
        if (typeof showSystemMessage === 'function') {
            showSystemMessage(
                'تم تجديد الروشتة',
                `تم تجديد العلاج بنجاح لمدة ${months} شهر. سيتمكن المريض من صرف الأدوية شهرياً من الصيدلية دون الحاجة لمراجعتك.`,
                null
            );
        } else {
            alert(`تم التجديد لمدة ${months} شهر.`);
        }
        
        // إخفاء الكارت بعد التجديد
        card.style.opacity = '0.5';
        card.style.pointerEvents = 'none';
        card.innerHTML = `<div class="text-center text-emerald-600 font-bold py-10">تم تجديد الروشتة بنجاح ✓</div>`;
    };
});