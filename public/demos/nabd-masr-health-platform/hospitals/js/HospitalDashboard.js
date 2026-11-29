/**
 * ملف HospitalDashboard.js
 * يعرض ملخص الدخول والحالة العامة للمستشفى
 */

const recentAdmissions = [
    { time: 'منذ 15 دقيقة', name: 'أحمد محمود سليمان', dept: 'الطوارئ', bed: 'قيد الانتظار', status: 'حرج' },
    { time: 'منذ ساعة', name: 'سارة عبد الرحمن', dept: 'العناية المركزة', bed: 'ICU-04', status: 'مستقر' },
    { time: 'منذ ساعتين', name: 'مصطفى كمال', dept: 'الجراحة العامة', bed: 'W-210', status: 'مستقر' },
    { time: 'منذ 4 ساعات', name: 'منى طارق', dept: 'الباطنة', bed: 'W-105', status: 'تحت الملاحظة' }
];

document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('admissions-list');
    
    if (list) {
        list.innerHTML = recentAdmissions.map(patient => {
            let statusClass = 'bg-blue-100 text-blue-700'; // مستقر
            if (patient.status === 'حرج') statusClass = 'bg-rose-100 text-rose-700 animate-pulse';
            else if (patient.status === 'تحت الملاحظة') statusClass = 'bg-amber-100 text-amber-700';

            return `
                <tr class="hover:bg-slate-50 transition">
                    <td class="px-4 py-4 text-sm font-bold text-slate-500">${patient.time}</td>
                    <td class="px-4 py-4 font-bold text-slate-800">${patient.name}</td>
                    <td class="px-4 py-4 text-sm text-slate-600">${patient.dept}</td>
                    <td class="px-4 py-4 font-mono text-sm font-bold ${patient.bed === 'قيد الانتظار' ? 'text-amber-500' : 'text-slate-600'}">${patient.bed}</td>
                    <td class="px-4 py-4">
                        <span class="px-3 py-1 rounded text-xs font-bold ${statusClass}">${patient.status}</span>
                    </td>
                </tr>
            `;
        }).join('');
    }
});