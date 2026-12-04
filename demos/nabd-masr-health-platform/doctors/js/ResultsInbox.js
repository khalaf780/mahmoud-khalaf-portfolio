/**
 * ملف ResultsInbox.js
 * يعرض إشعارات التحاليل الجاهزة + عرض النتيجة الكامل عند الضغط
 */

const inboxData = [
    {
        id: 1,
        patientName: 'أحمد محمود سليمان',
        testName: 'صورة دم كاملة (CBC)',
        lab: 'معامل المختبر',
        time: 'منذ 10 دقائق',
        isNew: true,
        type: 'lab',
        fullName: 'أحمد محمود سليمان'
    },
    {
        id: 2,
        patientName: 'سارة عبد الرحمن',
        testName: 'رنين مغناطيسي (MRI Brain)',
        lab: 'كايرو سكان',
        time: 'منذ ساعتين',
        isNew: true,
        type: 'scan',
        fullName: 'سارة عبد الرحمن'
    },
    {
        id: 3,
        patientName: 'مصطفى كمال',
        testName: 'تحليل سكر تراكمي (HbA1c)',
        lab: 'معامل البرج',
        time: 'أمس',
        isNew: false,
        type: 'lab',
        fullName: 'مصطفى كمال'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('inbox-list');

    function renderInbox() {
        list.innerHTML = inboxData.map(item => {
            const bgClass = item.isNew ? 'bg-emerald-50 border-emerald-200 shadow-md' : 'bg-white border-slate-200 shadow-sm opacity-75';
            const badge = item.isNew ? '<span class="bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">جديد</span>' : '';
            const icon = item.type === 'lab' 
                ? '<svg class="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>'
                : '<svg class="w-6 h-6 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>';

            return `
                <div class="result-card rounded-2xl border p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all ${bgClass}">
                    <div class="flex items-start gap-4">
                        <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 border border-slate-100">
                            ${icon}
                        </div>
                        <div>
                            <div class="flex items-center gap-2 mb-1">
                                <h3 class="font-bold text-lg text-slate-800">${item.testName}</h3>
                                ${badge}
                            </div>
                            <p class="text-sm text-slate-600 font-bold mb-1">المريض: ${item.patientName}</p>
                            <p class="text-xs text-slate-500">${item.lab} • ${item.time}</p>
                        </div>
                    </div>
                    <div class="flex gap-2">
                        <button onclick="showResult(${item.id})" 
                                class="bg-white border border-emerald-500 text-emerald-600 hover:bg-emerald-50 px-6 py-3 rounded-2xl font-bold text-sm transition flex items-center gap-2">
                            فتح وعرض النتيجة
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderInbox();

    // دالة عرض النتيجة الكاملة (ستاتيك)
    window.showResult = function(id) {
        const item = inboxData.find(i => i.id === id);
        if (!item) return;

        // ملء المودال
        document.getElementById('modalTestName').textContent = item.testName;
        document.getElementById('modalPatientName').textContent = item.patientName;
        document.getElementById('modalPatientFull').textContent = item.fullName;
        document.getElementById('modalIcon').innerHTML = item.type === 'lab' ? '🧪' : '📸';

        // إظهار المودال
        document.getElementById('resultModal').classList.remove('hidden');
        document.getElementById('resultModal').classList.add('flex');
    };

    window.closeResultModal = function() {
        const modal = document.getElementById('resultModal');
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    };

    // إخفاء الـ alert القديم واستبداله بالمودال
    window.markAsRead = function(id) {
        const item = inboxData.find(i => i.id === id);
        if(item) {
            item.isNew = false;
            renderInbox();
            showResult(id);
        }
    };
});