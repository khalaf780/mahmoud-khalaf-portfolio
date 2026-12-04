/**
 * ملف OperationsRoom.js
 * يعرض جدول العمليات الجراحية المخطط لها اليوم
 */

const operationsSchedule = [
    { time: '08:00 ص', or: 'OR-1', patient: 'أحمد محمود سليمان', nid: '2900101...', surgery: 'قلب مفتوح (CABG)', surgeon: 'د. يوسف حسن', status: 'جاري الآن' },
    { time: '10:30 ص', or: 'OR-2', patient: 'سارة عبد الرحمن', nid: '2850101...', surgery: 'استئصال مرارة (Laparoscopic)', surgeon: 'د. خالد سليم', status: 'قيد التجهيز' },
    { time: '01:00 م', or: 'OR-1', patient: 'مصطفى كمال', nid: '3020101...', surgery: 'تغيير مفصل ركبة', surgeon: 'د. طارق نور', status: 'مجدولة' }
];

document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('operations-list');
    
    if (list) {
        list.innerHTML = operationsSchedule.map(op => {
            let statusBadge = '';
            if (op.status === 'جاري الآن') statusBadge = '<span class="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-bold border border-rose-200 animate-pulse">جاري الآن</span>';
            else if (op.status === 'قيد التجهيز') statusBadge = '<span class="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold border border-amber-200">قيد التجهيز</span>';
            else statusBadge = '<span class="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold border border-slate-200">مجدولة</span>';

            return `
                <tr class="hover:bg-slate-50 transition">
                    <td class="px-6 py-4 font-bold text-indigo-700">${op.time}</td>
                    <td class="px-6 py-4 font-mono text-sm font-bold text-slate-600 bg-slate-100 rounded text-center">${op.or}</td>
                    <td class="px-6 py-4">
                        <div class="font-bold text-slate-800">${op.patient}</div>
                        <div class="font-mono text-xs text-slate-500">${op.nid}</div>
                    </td>
                    <td class="px-6 py-4">
                        <div class="font-bold text-slate-700">${op.surgery}</div>
                        <div class="text-xs text-slate-500">الجراح: ${op.surgeon}</div>
                    </td>
                    <td class="px-6 py-4">${statusBadge}</td>
                </tr>
            `;
        }).join('');
    }
});