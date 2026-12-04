/**
 * ملف VaccinationRecord.js
 * يعرض سجل التطعيمات الإجبارية والاختيارية
 */

const vaccinesData = [
    { name: 'شلل الأطفال (Polio)', date: '15 يوليو 1990', type: 'إجباري (وزارة الصحة)', status: 'مكتمل', dose: 'جرعة أولى' },
    { name: 'الالتهاب الكبدي ب (Hepatitis B)', date: '10 سبتمبر 1990', type: 'إجباري (وزارة الصحة)', status: 'مكتمل', dose: 'جرعة أولى' },
    { name: 'لقاح فيروس كورونا (COVID-19)', date: '20 مارس 2021', type: 'حملة قومية', status: 'مكتمل', dose: 'أسترازينيكا - جرعة 1' },
    { name: 'لقاح فيروس كورونا (COVID-19)', date: '15 يونيو 2021', type: 'حملة قومية', status: 'مكتمل', dose: 'أسترازينيكا - جرعة 2' },
    { name: 'الإنفلونزا الموسمية (Flu Shot)', date: 'موعد مقترح: أكتوبر القادم', type: 'اختياري/موسمي', status: 'قادم', dose: 'جرعة سنوية' }
];

document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('vaccines-list');

    list.innerHTML = vaccinesData.map(vac => {
        const isCompleted = vac.status === 'مكتمل';
        const iconColor = isCompleted ? 'text-emerald-500 bg-emerald-50' : 'text-slate-400 bg-slate-50';
        const iconPath = isCompleted 
            ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>' 
            : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>';

        return `
            <li class="p-6 flex items-start sm:items-center gap-4 hover:bg-slate-50 transition">
                <div class="w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${iconColor}">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">${iconPath}</svg>
                </div>
                <div class="flex-grow">
                    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-1">
                        <h3 class="font-bold text-lg text-slate-800">${vac.name}</h3>
                        <span class="text-sm font-bold ${isCompleted ? 'text-emerald-600' : 'text-slate-500'}">${vac.date}</span>
                    </div>
                    <p class="text-sm text-slate-500 mb-1">${vac.dose}</p>
                    <span class="inline-block bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded border border-slate-200">${vac.type}</span>
                </div>
            </li>
        `;
    }).join('');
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
        filename: `سجل_التطعيمات_${new Date().toLocaleDateString('ar-EG')}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    };
    
    html2pdf().set(opt).from(content).save().then(() => {
        button.disabled = false;
        button.innerHTML = oldText;
    });
}