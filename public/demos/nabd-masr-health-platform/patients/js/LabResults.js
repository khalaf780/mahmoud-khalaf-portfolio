/**
 * ملف LabResults.js
 * يعرض ملفات الـ PDF للتحاليل وصور الأشعة مع إمكانية التبديل بينهما
 */

const resultsData = {
    labs: [
        { title: 'صورة دم كاملة (CBC)', date: '12 أكتوبر 2026', center: 'معامل المختبر', status: 'جاهز', type: 'pdf' },
        { title: 'تحليل وظائف كبد (ALT, AST)', date: '05 سبتمبر 2026', center: 'معامل البرج', status: 'جاهز', type: 'pdf' },
        { title: 'تحليل سكر تراكمي (HbA1c)', date: 'اليوم', center: 'معمل مستشفى النيل التخصصي', status: 'جاري الفحص', type: 'pending' }
    ],
    scans: [
        { title: 'أشعة مقطعية على الصدر (CT Scan)', date: '20 أغسطس 2025', center: 'مركز ألفا للأشعة', status: 'جاهز', type: 'image' },
        { title: 'رنين مغناطيسي على الركبة (MRI)', date: '10 فبراير 2024', center: 'كايرو سكان', status: 'جاهز', type: 'image' }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    const tabLabs = document.getElementById('tab-labs');
    const tabScans = document.getElementById('tab-scans');
    const grid = document.getElementById('results-grid');

    function renderCards(category) {
        const data = resultsData[category];
        grid.innerHTML = data.map(item => {
            let actionButton = '';
            let icon = '';

            if (item.status === 'جاري الفحص') {
                actionButton = `<span class="text-sm font-bold text-amber-500 bg-amber-50 px-3 py-1 rounded-full animate-pulse">قيد الانتظار...</span>`;
                icon = `<div class="w-12 h-12 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center shrink-0"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div>`;
            } else if (item.type === 'pdf') {
                actionButton = `<button class="text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition shadow flex items-center gap-2"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg> تحميل PDF</button>`;
                icon = `<div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg></div>`;
            } else if (item.type === 'image') {
                actionButton = `<button class="text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-lg transition shadow flex items-center gap-2"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg> عرض الأشعة</button>`;
                icon = `<div class="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg></div>`;
            }

            return `
                <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition flex flex-col justify-between">
                    <div class="flex items-start gap-4 mb-4">
                        ${icon}
                        <div>
                            <h3 class="font-bold text-slate-800">${item.title}</h3>
                            <p class="text-sm text-slate-500 mt-1">${item.center}</p>
                            <p class="text-xs font-bold text-slate-400 mt-1">${item.date}</p>
                        </div>
                    </div>
                    <div class="flex justify-end border-t border-slate-100 pt-4 mt-2">
                        ${actionButton}
                    </div>
                </div>
            `;
        }).join('');
    }

    // التبديل بين التبويبات
    function switchTab(activeTab, inactiveTab, category) {
        activeTab.classList.add('bg-white', 'shadow-sm', 'text-blue-700', 'font-bold');
        activeTab.classList.remove('text-slate-600', 'font-medium');
        
        inactiveTab.classList.remove('bg-white', 'shadow-sm', 'text-blue-700', 'font-bold');
        inactiveTab.classList.add('text-slate-600', 'font-medium');
        
        renderCards(category);
    }

    tabLabs.addEventListener('click', () => switchTab(tabLabs, tabScans, 'labs'));
    tabScans.addEventListener('click', () => switchTab(tabScans, tabLabs, 'scans'));

    // العرض الافتراضي
    renderCards('labs');
});

// دالة تصدير المحتوى إلى PDF
function exportToPDF() {
    const content = document.querySelector('main');
    const button = document.querySelector('button[onclick="exportToPDF()"]');
    
    // تعطيل الزر أثناء المعالجة
    button.disabled = true;
    const oldText = button.innerHTML;
    button.innerHTML = '<svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg> جاري التحميل...';
    
    const opt = {
        margin: 10,
        filename: `التحاليل_والأشعة_${new Date().toLocaleDateString('ar-EG')}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    };
    
    html2pdf().set(opt).from(content).save().then(() => {
        button.disabled = false;
        button.innerHTML = oldText;
    });
}