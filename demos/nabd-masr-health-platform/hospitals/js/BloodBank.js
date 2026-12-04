/**
 * ملف BloodBank.js
 * إدارة أرصدة فصائل الدم وطلب إمدادات الطوارئ
 */

const bloodInventory = [
    { type: 'O+', count: 12, status: 'مستقر' },
    { type: 'O-', count: 2, status: 'حرج' },
    { type: 'A+', count: 15, status: 'مستقر' },
    { type: 'A-', count: 4, status: 'متوسط' },
    { type: 'B+', count: 8, status: 'متوسط' },
    { type: 'B-', count: 1, status: 'حرج' },
    { type: 'AB+', count: 5, status: 'متوسط' },
    { type: 'AB-', count: 0, status: 'نفد' }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('blood-inventory');

    function renderInventory() {
        grid.innerHTML = bloodInventory.map(item => {
            let bgClass = 'bg-white border-slate-200';
            let countClass = 'text-slate-800';
            let badgeClass = 'bg-slate-100 text-slate-600';

            if (item.status === 'حرج' || item.status === 'نفد') {
                bgClass = 'bg-rose-50 border-rose-300';
                countClass = 'text-rose-600';
                badgeClass = 'bg-rose-200 text-rose-800 animate-pulse';
            } else if (item.status === 'متوسط') {
                bgClass = 'bg-amber-50 border-amber-200';
                countClass = 'text-amber-600';
                badgeClass = 'bg-amber-200 text-amber-800';
            } else {
                badgeClass = 'bg-emerald-100 text-emerald-800';
            }

            return `
                <div class="${bgClass} p-6 rounded-3xl shadow-sm border text-center flex flex-col items-center justify-center transition hover:shadow-md">
                    <div class="text-4xl font-extrabold text-rose-600 mb-2 font-mono flex items-center gap-1">
                        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path></svg>
                        ${item.type}
                    </div>
                    <div class="text-3xl font-black ${countClass} mb-3">${item.count} <span class="text-sm font-normal text-slate-500">كيس</span></div>
                    <span class="text-xs font-bold px-3 py-1 rounded-full ${badgeClass}">${item.status}</span>
                </div>
            `;
        }).join('');
    }

    renderInventory();

    window.requestBloodModal = function() {
        if (typeof showSystemMessage === 'function') {
            showSystemMessage(
                'طلب دعم طارئ',
                'تم إرسال إشارة استغاثة لبنك الدم المركزي ومستشفيات النطاق الجغرافي لتوفير فصائل (O-) و (AB-).',
                null
            );
        }
    };
});