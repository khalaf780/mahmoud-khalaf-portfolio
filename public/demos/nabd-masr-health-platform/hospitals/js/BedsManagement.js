/**
 * ملف BedsManagement.js
 * يتحكم في عرض خريطة الأسرة بناءً على القسم المختار
 */

const mockBeds = {
    icu: [
        { id: 'ICU-01', status: 'occupied', patient: 'محمد سيد', nid: '2800101...' },
        { id: 'ICU-02', status: 'occupied', patient: 'سارة علي', nid: '2900101...' },
        { id: 'ICU-03', status: 'available', patient: null },
        { id: 'ICU-04', status: 'occupied', patient: 'أحمد محمود', nid: '2850101...' },
        { id: 'ICU-05', status: 'cleaning', patient: null },
        { id: 'ICU-06', status: 'available', patient: null }
    ],
    general: [
        { id: 'W-101', status: 'occupied', patient: 'منى طارق' },
        { id: 'W-102', status: 'available', patient: null },
        { id: 'W-103', status: 'available', patient: null },
        { id: 'W-104', status: 'occupied', patient: 'كريم حسن' }
    ],
    er: [
        { id: 'ER-01', status: 'occupied', patient: 'مجهول الهوية (حادث)' },
        { id: 'ER-02', status: 'available', patient: null },
        { id: 'ER-03', status: 'available', patient: null }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const wardFilter = document.getElementById('ward-filter');
    const bedsGrid = document.getElementById('beds-grid');

    function renderBeds(ward) {
        const beds = mockBeds[ward] || [];
        
        bedsGrid.innerHTML = beds.map(bed => {
            let bgClass, iconClass, statusText;
            
            if (bed.status === 'available') {
                bgClass = 'bg-emerald-50 border-emerald-200 hover:border-emerald-500 cursor-pointer';
                iconClass = 'text-emerald-500';
                statusText = 'متاح للتسكين';
            } else if (bed.status === 'occupied') {
                bgClass = 'bg-rose-50 border-rose-200';
                iconClass = 'text-rose-500';
                statusText = bed.patient;
            } else {
                bgClass = 'bg-amber-50 border-amber-200';
                iconClass = 'text-amber-500';
                statusText = 'جاري التجهيز';
            }

            return `
                <div class="${bgClass} border-2 rounded-2xl p-4 flex flex-col items-center justify-center text-center transition-all h-32 relative group" onclick="handleBedClick('${bed.id}', '${bed.status}')">
                    <svg class="w-8 h-8 ${iconClass} mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
                    <span class="font-bold font-mono text-slate-800">${bed.id}</span>
                    <span class="text-xs font-semibold mt-1 text-slate-600 truncate w-full px-1">${statusText}</span>
                    
                    ${bed.status === 'available' ? `
                    <div class="absolute inset-0 bg-emerald-600 bg-opacity-90 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span class="text-white font-bold text-sm">تسكين مريض</span>
                    </div>
                    ` : ''}
                </div>
            `;
        }).join('');
    }

    wardFilter.addEventListener('change', (e) => renderBeds(e.target.value));
    renderBeds('icu'); // العرض الافتراضي
});

// دالة لمعالجة النقر على السرير (متاحة عالمياً)
window.handleBedClick = function(bedId, status) {
    if (status === 'available' && typeof showSystemMessage === 'function') {
        showSystemMessage(
            `تسكين السرير ${bedId}`,
            `تم حجز السرير ${bedId} بنجاح. يرجى التوجه لنظام الإدخال لربطه بالرقم القومي للمريض.`
        );
    } else if (status === 'occupied') {
        alert('هذا السرير مشغول حالياً.');
    }
};