/**
 * ملف MedicalRecord.js
 * يرسم الشريط الزمني (Timeline) لكل الإجراءات الطبية الخاصة بالمريض
 */

const medicalHistory = [
    {
        date: '10 أكتوبر 2026',
        type: 'كشف عيادة',
        title: 'زيارة طبيب الباطنة',
        doctor: 'د. هدى عبد الله',
        details: 'المريض يشتكي من آلام في المعدة، تم وصف علاج وتشخيص التهاب بسيط في جدار المعدة.',
        color: 'bg-blue-500'
    },
    {
        date: '15 سبتمبر 2026',
        type: 'تحليل معملي',
        title: 'صورة دم كاملة (CBC)',
        doctor: 'معامل المختبر',
        details: 'تم رفع نتيجة التحليل على النظام. النسب طبيعية ما عدا نقص طفيف في الهيموجلوبين.',
        color: 'bg-emerald-500'
    },
    {
        date: '02 فبراير 2024',
        type: 'عملية جراحية',
        title: 'استئصال الزائدة الدودية',
        doctor: 'مستشفى الجامعة التعليمي',
        details: 'تمت العملية بنجاح بدون مضاعفات. فترة نقاهة لمدة أسبوعين.',
        color: 'bg-rose-500'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const timeline = document.getElementById('medical-timeline');
    
    timeline.innerHTML = medicalHistory.map(record => `
        <div class="relative">
            <!-- الدائرة الملونة على الخط الزمني -->
            <div class="absolute w-5 h-5 ${record.color} rounded-full -right-[34px] top-1 border-4 border-white shadow-sm"></div>
            
            <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
                <div class="flex justify-between items-start mb-2">
                    <span class="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">${record.date}</span>
                    <span class="text-xs font-bold text-slate-600 border border-slate-200 px-2 py-1 rounded-full">${record.type}</span>
                </div>
                <h3 class="text-lg font-bold text-slate-800 mb-1">${record.title}</h3>
                <p class="text-sm font-semibold text-blue-600 mb-2">بواسطة: ${record.doctor}</p>
                <p class="text-slate-600 text-sm leading-relaxed">${record.details}</p>
            </div>
        </div>
    `).join('');
});

// دالة تصدير المحتوى إلى PDF
function exportToPDF() {
    const content = document.querySelector('main');
    const button = document.querySelector('button[onclick="exportToPDF()"]');
    
    // تعطيل الزر أثناء المعالجة
    button.disabled = true;
    button.textContent = 'جاري التصدير...';
    
    const opt = {
        margin: 10,
        filename: `سجلك_الطبي_${new Date().toLocaleDateString('ar-EG')}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    };
    
    html2pdf().set(opt).from(content).save().then(() => {
        button.disabled = false;
        button.innerHTML = `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8m0 8l-4-2m4 2l4-2"></path></svg>
        تصدير كـ PDF`;
    });
}