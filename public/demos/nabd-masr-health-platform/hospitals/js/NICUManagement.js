/**
 * ملف NICUManagement.js
 * إدارة الحضانات والأطفال المبتسرين
 */

const nicuData = [
    { id: 'NICU-01', status: 'occupied', baby: 'طفل/ سارة عبد الرحمن', weight: '1.2 KG' },
    { id: 'NICU-02', status: 'occupied', baby: 'طفل/ منى طارق', weight: '1.5 KG' },
    { id: 'NICU-03', status: 'available', baby: null },
    { id: 'NICU-04', status: 'maintenance', baby: null },
    { id: 'NICU-05', status: 'available', baby: null }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('nicu-grid');

    grid.innerHTML = nicuData.map(incubator => {
        let bgClass, iconColor, statusText;
        
        if (incubator.status === 'available') {
            bgClass = 'bg-cyan-50 border-cyan-200 hover:border-cyan-500 cursor-pointer';
            iconColor = 'text-cyan-500';
            statusText = 'متاح للاستقبال';
        } else if (incubator.status === 'occupied') {
            bgClass = 'bg-indigo-50 border-indigo-300';
            iconColor = 'text-indigo-500';
            statusText = incubator.baby;
        } else {
            bgClass = 'bg-slate-100 border-slate-300 opacity-70';
            iconColor = 'text-slate-400';
            statusText = 'تحت التعقيم / صيانة';
        }

        return `
            <div class="${bgClass} border-2 rounded-3xl p-5 flex flex-col items-center justify-center text-center transition-all h-40 relative group" onclick="handleNicuClick('${incubator.id}', '${incubator.status}')">
                <svg class="w-10 h-10 ${iconColor} mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                <span class="font-bold font-mono text-slate-800 text-lg">${incubator.id}</span>
                <span class="text-xs font-bold mt-1 text-slate-600">${statusText}</span>
                ${incubator.weight ? `<span class="text-[10px] bg-white px-2 py-0.5 rounded mt-1 shadow-sm font-mono">${incubator.weight}</span>` : ''}
            </div>
        `;
    }).join('');
});

window.handleNicuClick = function(id, status) {
    if (status === 'available' && typeof showSystemMessage === 'function') {
        showSystemMessage('حجز حضانة', `تم حجز الحضانة ${id} بنجاح. يرجى إدخال بيانات الأم لتسجيل الدخول.`, null);
    }
};