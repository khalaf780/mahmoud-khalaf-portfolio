/**
 * ملف E_Prescription.js
 * يتحكم في إضافة الأدوية ديناميكياً وإصدار الروشتة
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. التقاط الرقم القومي من الرابط (إذا جاء الطبيب من لوحة التحكم)
    const urlParams = new URLSearchParams(window.location.search);
    const nidParam = urlParams.get('nid');
    if (nidParam) {
        document.getElementById('rx-nid').value = nidParam;
    }

    const container = document.getElementById('medications-container');
    const addBtn = document.getElementById('add-med-btn');
    const form = document.getElementById('prescriptionForm');

    // 2. إضافة سطر دواء جديد
    addBtn.addEventListener('click', () => {
        const newRow = document.createElement('div');
        newRow.className = 'flex flex-col sm:flex-row gap-3 med-row';
        newRow.innerHTML = `
            <input type="text" placeholder="اسم الدواء" required class="flex-1 border border-slate-300 rounded-lg px-4 py-2 outline-none focus:border-emerald-500 font-mono" dir="ltr">
            <input type="text" placeholder="الجرعة" required class="flex-1 border border-slate-300 rounded-lg px-4 py-2 outline-none focus:border-emerald-500">
            <button type="button" class="remove-med-btn bg-rose-50 text-rose-600 px-3 py-2 rounded-lg hover:bg-rose-100 transition">
                <svg class="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
            </button>
        `;
        container.appendChild(newRow);
        updateRemoveButtons();
    });

    // 3. حذف سطر دواء
    container.addEventListener('click', (e) => {
        const removeBtn = e.target.closest('.remove-med-btn');
        if (removeBtn && !removeBtn.disabled) {
            removeBtn.closest('.med-row').remove();
            updateRemoveButtons();
        }
    });

    // 4. تعطيل زر الحذف إذا كان هناك سطر واحد فقط
    function updateRemoveButtons() {
        const rows = container.querySelectorAll('.med-row');
        const btns = container.querySelectorAll('.remove-med-btn');
        btns.forEach(btn => {
            btn.disabled = rows.length === 1;
            if(rows.length === 1) btn.classList.add('opacity-50', 'cursor-not-allowed');
            else btn.classList.remove('opacity-50', 'cursor-not-allowed');
        });
    }

    // 5. معالجة إرسال النموذج
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (typeof showSystemMessage === 'function') {
            showSystemMessage(
                'تم إصدار الروشتة بنجاح',
                'تم حفظ الروشتة في الملف الطبي الموحد للمريض، ويمكنه صرفها من أي صيدلية بالرقم القومي.',
                'DoctorDashboard.html'
            );
        }
    });
});