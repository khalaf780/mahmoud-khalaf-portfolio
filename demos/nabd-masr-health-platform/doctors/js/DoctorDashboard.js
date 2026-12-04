/**
 * ملف DoctorDashboard.js
 * يعرض قائمة انتظار المرضى للطبيب في لوحته الرئيسية
 */

const mockQueue = [
    { time: '10:00 ص', name: 'أحمد محمود سليمان', nid: '29001010100011', status: 'تم الكشف' },
    { time: '10:30 ص', name: 'سارة عبد الرحمن', nid: '28501010100022', status: 'في الداخل' },
    { time: '11:00 ص', name: 'مصطفى كمال', nid: '30201010100031', status: 'في الانتظار' },
    { time: '11:30 ص', name: 'منى طارق', nid: '29501010100042', status: 'في الانتظار' }
];

document.addEventListener('DOMContentLoaded', () => {
    const queueList = document.getElementById('queue-list');
    
    if (queueList) {
        queueList.innerHTML = mockQueue.map(patient => {
            let statusBadge = '';
            if (patient.status === 'تم الكشف') statusBadge = '<span class="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-bold">تم الكشف</span>';
            else if (patient.status === 'في الداخل') statusBadge = '<span class="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-bold animate-pulse">في الداخل</span>';
            else statusBadge = '<span class="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-bold">في الانتظار</span>';

            return `
                <tr class="hover:bg-slate-50 transition">
                    <td class="px-4 py-3 text-sm font-bold text-slate-600">${patient.time}</td>
                    <td class="px-4 py-3 font-bold text-slate-800">${patient.name}</td>
                    <td class="px-4 py-3 font-mono text-sm text-slate-500">${patient.nid}</td>
                    <td class="px-4 py-3">${statusBadge}</td>
                    <td class="px-4 py-3 text-center space-x-2 space-x-reverse">
                        <a href="PatientHistory.html?nid=${patient.nid}" class="text-xs bg-slate-200 hover:bg-slate-300 text-slate-700 px-3 py-1.5 rounded transition font-bold">الملف الطبي</a>
                        <a href="E_Prescription.html?nid=${patient.nid}" class="text-xs bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded transition font-bold">روشتة</a>
                    </td>
                </tr>
            `;
        }).join('');
    }
});