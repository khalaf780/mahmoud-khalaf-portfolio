/**
 * ملف AdvancedSearch.js
 * يتحكم في الفلاتر الهرمية (المحافظة -> المنطقة) وعرض النتائج الوهمية
 */

const areasData = {
    cairo: ['المعادي', 'مدينة نصر', 'شبرا', 'مصر الجديدة'],
    giza: ['الدقي', 'المهندسين', 'الهرم', 'الشيخ زايد']
};

const mockResults = [
    { name: 'د. يوسف حسن علي', type: 'عيادة خاصة', specialty: 'جراحة', area: 'المعادي', gov: 'cairo' },
    { name: 'مستشفى النيل التخصصي', type: 'مستشفى', specialty: 'متعدد التخصصات', area: 'مدينة نصر', gov: 'cairo' },
    { name: 'د. هدى عبد الله', type: 'عيادة خاصة', specialty: 'باطنة', area: 'الدقي', gov: 'giza' },
    { name: 'صيدلية النور', type: 'صيدلية', specialty: 'أدوية', area: 'المهندسين', gov: 'giza' }
];

document.addEventListener('DOMContentLoaded', () => {
    const govSelect = document.getElementById('filter-gov');
    const areaSelect = document.getElementById('filter-area');
    const searchBtn = document.getElementById('btn-search');
    const resultsContainer = document.getElementById('search-results');

    // 1. فلتر هرمي: تغيير المناطق بناءً على المحافظة
    govSelect.addEventListener('change', function() {
        const gov = this.value;
        areaSelect.innerHTML = '<option value="">الكل</option>';
        
        if (gov && areasData[gov]) {
            areaSelect.disabled = false;
            areasData[gov].forEach(area => {
                areaSelect.innerHTML += `<option value="${area}">${area}</option>`;
            });
        } else {
            areaSelect.disabled = true;
            areaSelect.innerHTML = '<option value="">اختر المحافظة أولاً</option>';
        }
    });

    // 2. زر البحث
    searchBtn.addEventListener('click', () => {
        const selectedGov = govSelect.value;
        const selectedArea = areaSelect.value;
        
        let filtered = mockResults;
        
        if (selectedGov) {
            filtered = filtered.filter(item => item.gov === selectedGov);
        }
        if (selectedArea) {
            filtered = filtered.filter(item => item.area === selectedArea);
        }

        renderResults(filtered);
    });

    // دالة رسم النتائج
    function renderResults(data) {
        if (data.length === 0) {
            resultsContainer.innerHTML = '<div class="col-span-full text-center text-slate-500 py-10">لا توجد نتائج مطابقة لبحثك.</div>';
            return;
        }

        resultsContainer.innerHTML = data.map((item, idx) => `
            <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
                <div class="flex items-center gap-3 mb-3">
                    <div class="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold">
                        ${item.type === 'صيدلية' ? 'ص' : 'ط'}
                    </div>
                    <div>
                        <h3 class="font-bold text-slate-800 text-lg">${item.name}</h3>
                        <p class="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded inline-block mt-1">${item.type}</p>
                    </div>
                </div>
                <div class="text-sm text-slate-600 mt-4 space-y-2">
                    <p><span class="font-bold">التخصص:</span> ${item.specialty}</p>
                    <p><span class="font-bold">المنطقة:</span> ${item.area}</p>
                </div>
                <button onclick="bookAppointment('${item.name}', '${item.type}')" class="mt-5 w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2 rounded-xl transition text-sm">
                    التفاصيل والحجز
                </button>
            </div>
        `).join('');
    }

    // عرض الكل في البداية
    renderResults(mockResults);
});

function bookAppointment(name, type) {
    if (type === 'صيدلية') {
        if (typeof showSystemMessage === 'function') {
            showSystemMessage('معلومة', `جاري فتح صفحة ${name}...`);
        } else {
            alert(`جاري فتح صفحة ${name}`);
        }
    } else {
        window.location.href = 'BookAppointment.html';
    }
}