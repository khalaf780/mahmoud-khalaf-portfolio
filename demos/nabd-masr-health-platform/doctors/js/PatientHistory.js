/**
 * ملف PatientHistory.js
 * للبحث عن المريض وعرض تاريخه المرضي للطبيب
 */

const mockDatabase = {
    '29001010100011': {
        name: 'أحمد محمود سليمان',
        allergy: 'البنسلين',
        history: [
            { date: '15 سبتمبر 2026', type: 'تحليل', title: 'صورة دم كاملة (CBC)', doc: 'معمل المختبر', details: 'النسب طبيعية.' },
            { date: '02 فبراير 2024', type: 'عملية', title: 'استئصال زائدة', doc: 'م. الجامعة التعليمي', details: 'تمت بنجاح.' }
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-nid');
    const searchBtn = document.getElementById('search-btn');
    const dataSection = document.getElementById('patient-data-section');

    // التقاط الـ NID من الرابط (إذا تم التحويل من اللوحة الرئيسية)
    const urlParams = new URLSearchParams(window.location.search);
    const nidParam = urlParams.get('nid');
    if (nidParam) {
        searchInput.value = nidParam;
        performSearch(nidParam);
    }

    searchBtn.addEventListener('click', () => {
        performSearch(searchInput.value);
    });

    function performSearch(nid) {
        if(nid.length !== 14) {
            alert('الرجاء إدخال رقم قومي صحيح (14 رقم)');
            return;
        }

        const patient = mockDatabase[nid];
        
        if (patient) {
            // تعبئة البيانات
            document.getElementById('p-name').innerText = patient.name;
            document.getElementById('p-nid').innerText = nid;
            document.getElementById('p-allergy').innerText = patient.allergy;
            
            // تعبئة الشريط الزمني
            const timeline = document.getElementById('history-timeline');
            timeline.innerHTML = patient.history.map(record => `
                <div class="relative">
                    <div class="absolute w-4 h-4 bg-emerald-500 rounded-full -right-[30px] top-1.5 border-2 border-white shadow"></div>
                    <div class="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                        <div class="flex justify-between items-center mb-1">
                            <span class="text-xs font-bold text-slate-500">${record.date}</span>
                            <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">${record.type}</span>
                        </div>
                        <h4 class="font-bold text-slate-800">${record.title}</h4>
                        <p class="text-xs text-blue-600 mb-2">بواسطة: ${record.doc}</p>
                        <p class="text-sm text-slate-600">${record.details}</p>
                    </div>
                </div>
            `).join('');

            // إظهار القسم
            dataSection.classList.remove('hidden');
        } else {
            alert('لم يتم العثور على مريض بهذا الرقم.');
            dataSection.classList.add('hidden');
        }
    }
});