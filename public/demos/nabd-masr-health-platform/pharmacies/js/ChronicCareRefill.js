/**
 * ملف ChronicCareRefill.js
 * يعرض المرضى المستحقين لصرف العلاج الشهري ويسمح بإرسال تذكير لهم
 */

const upcomingRefills = [
    {
        id: 'ref1',
        patientName: 'أحمد محمود سليمان',
        phone: '01000000001',
        dueDate: 'غداً',
        status: 'مستحق', // مستحق، متأخر، مجهز
        meds: ['Mixtard 30 HM (2 Vials)', 'Glucophage 500mg (1 Box)']
    },
    {
        id: 'ref2',
        patientName: 'مصطفى كمال',
        phone: '01000000002',
        dueDate: 'بعد 3 أيام',
        status: 'مستحق',
        meds: ['Concor 5mg (1 Box)']
    },
    {
        id: 'ref3',
        patientName: 'فاطمة السيد',
        phone: '01000000003',
        dueDate: 'منذ يومين',
        status: 'متأخر',
        meds: ['Eltroxin 50mcg (1 Box)']
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('refills-list');

    function renderList() {
        list.innerHTML = upcomingRefills.map(item => {
            let statusColor = '';
            if (item.status === 'مستحق') statusColor = 'bg-blue-100 text-blue-800';
            else if (item.status === 'متأخر') statusColor = 'bg-rose-100 text-rose-800 animate-pulse';
            else statusColor = 'bg-emerald-100 text-emerald-800';

            return `
                <div class="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between" id="card-${item.id}">
                    <div>
                        <div class="flex justify-between items-start mb-4">
                            <div>
                                <h3 class="font-bold text-xl text-slate-800">${item.patientName}</h3>
                                <p class="text-sm text-slate-500 font-mono mt-1">📞 ${item.phone}</p>
                            </div>
                            <span class="px-3 py-1 rounded-full text-xs font-bold ${statusColor}">موعد الاستلام: ${item.dueDate}</span>
                        </div>
                        
                        <div class="bg-slate-50 rounded-xl p-4 border border-slate-100 mb-6">
                            <p class="text-xs font-bold text-slate-500 mb-2 uppercase">الروشتة الشهرية:</p>
                            <ul class="list-disc list-inside text-sm font-bold text-slate-700 font-mono" dir="ltr">
                                ${item.meds.map(med => `<li>${med}</li>`).join('')}
                            </ul>
                        </div>
                    </div>

                    <div class="flex gap-2">
                        <button onclick="preparePackage('${item.id}')" class="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2.5 rounded-lg transition shadow-sm">
                            تجهيز الطلبية
                        </button>
                        <button onclick="sendReminder('${item.patientName}')" class="flex-1 bg-white border-2 border-slate-200 hover:border-blue-500 hover:text-blue-600 text-slate-600 font-bold py-2.5 rounded-lg transition">
                            إرسال SMS للمريض
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderList();

    window.preparePackage = function(id) {
        const card = document.getElementById(`card-${id}`);
        card.style.opacity = '0.6';
        card.style.pointerEvents = 'none';
        
        if (typeof showSystemMessage === 'function') {
            showSystemMessage('تم التجهيز', 'تم حجز الأدوية من المخزون، وهي في انتظار وصول المريض لاستلامها بصمة/برقم قومي.', null);
        }
    };

    window.sendReminder = function(name) {
        if (typeof showSystemMessage === 'function') {
            showSystemMessage('تم الإرسال', `تم إرسال رسالة نصية (SMS) للمريض ${name} لتذكيره بموعد استلام أدويته الشهرية.`, null);
        } else {
            alert('تم الإرسال');
        }
    };
});