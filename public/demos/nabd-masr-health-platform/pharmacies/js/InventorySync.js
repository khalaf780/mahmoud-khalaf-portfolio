/**
 * ملف InventorySync.js
 * لمعالجة نموذج إبلاغ وزارة الصحة بنواقص الأدوية
 */

const currentShortages = [
    { name: 'Humulin R 100IU/ml', date: 'منذ يومين', status: 'جاري الضخ للصيدليات', color: 'text-amber-600 bg-amber-50' },
    { name: 'Clexane 40mg Syringes', date: 'منذ أسبوع', status: 'متاح في صيدليات الإسعاف', color: 'text-blue-600 bg-blue-50' }
];

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. رسم الجدول المبدئي
    const tableBody = document.getElementById('shortages-list');
    
    function renderTable() {
        tableBody.innerHTML = currentShortages.map(item => `
            <tr class="hover:bg-slate-50 transition">
                <td class="px-4 py-4 font-bold text-slate-800 font-mono" dir="ltr">${item.name}</td>
                <td class="px-4 py-4 text-sm text-slate-500">${item.date}</td>
                <td class="px-4 py-4">
                    <span class="px-3 py-1 rounded text-xs font-bold ${item.color}">${item.status}</span>
                </td>
            </tr>
        `).join('');
    }
    
    renderTable();

    // 2. معالجة نموذج الإضافة
    const form = document.getElementById('shortageForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const drugName = document.getElementById('drug-name').value;
            const severity = document.getElementById('drug-severity').value;
            
            // إضافة للجدول (محاكاة)
            currentShortages.unshift({
                name: drugName,
                date: 'الآن',
                status: 'تم التسجيل بهيئة الدواء',
                color: severity === 'حرجة' ? 'text-rose-600 bg-rose-50' : 'text-amber-600 bg-amber-50'
            });
            
            renderTable();
            form.reset();

            if (typeof showSystemMessage === 'function') {
                showSystemMessage(
                    'تم رفع تقرير النواقص',
                    'تم تسجيل الدواء في قاعدة بيانات هيئة الدواء المصرية وسيتم توجيه الموزعين لدعم الصيدلية في أقرب وقت.',
                    null // عدم التوجيه لصفحة أخرى
                );
            }
        });
    }
});