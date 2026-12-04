/**
 * ملف FamilyDependents.js
 * إدارة أفراد الأسرة وإضافتهم
 */

let dependents = [
    { name: 'ياسين أحمد محمود', relation: 'ابن', nid: '31501010100091', age: '10 سنوات' },
    { name: 'فاطمة كمال السيد', relation: 'أم', nid: '26001010100122', age: '66 سنة' }
];

document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('dependents-list');
    const form = document.getElementById('addDependentForm');
    const modal = document.getElementById('add-dependent-modal');

    function renderDependents() {
        if (dependents.length === 0) {
            list.innerHTML = '<div class="col-span-full text-center text-slate-500 py-10">لا يوجد أفراد مضافين في أسرتك حالياً.</div>';
            return;
        }

        list.innerHTML = dependents.map((dep, idx) => `
            <div class="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex flex-col items-center text-center relative overflow-hidden group">
                <div class="absolute top-0 w-full h-16 bg-blue-50 -z-10"></div>
                <div class="w-20 h-20 bg-white border-4 border-blue-100 text-blue-500 rounded-full flex items-center justify-center mt-2 mb-4 shadow-sm">
                    <svg class="w-10 h-10" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path></svg>
                </div>
                <h3 class="font-bold text-lg text-slate-800">${dep.name}</h3>
                <span class="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold mt-2 mb-4 border border-slate-200">${dep.relation} • ${dep.age}</span>
                <div class="w-full flex gap-2">
                    <button onclick="viewDependentProfile(${idx})" class="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 rounded-lg font-bold text-sm transition">عرض الملف</button>
                    <button onclick="removeDependant(${idx})" class="flex-1 bg-white border border-slate-200 hover:border-rose-300 hover:text-rose-600 text-slate-600 py-2 rounded-lg font-bold text-sm transition">إزالة</button>
                </div>
            </div>
        `).join('');
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const relation = document.getElementById('dep-relation').value;
        const nid = document.getElementById('dep-nid').value;

        // محاكاة الاتصال بالسجل المدني لجلب الاسم
        dependents.push({
            name: 'فرد جديد (تم جلبه من السجل)',
            relation: relation,
            nid: nid,
            age: 'عمر محسوب'
        });

        renderDependents();
        modal.classList.add('hidden');
        form.reset();

        if (typeof showSystemMessage === 'function') {
            showSystemMessage('نجاح', 'تم ربط التابع بملفك بنجاح.');
        } else {
            alert('تمت الإضافة بنجاح');
        }
    });

    renderDependents();
});

function viewDependentProfile(idx) {
    const dep = dependents[idx];
    if (typeof showSystemMessage === 'function') {
        showSystemMessage('معلومة', `جاري فتح ملف ${dep.name}...`);
    } else {
        alert(`ملف ${dep.name}`);
    }
}

function removeDependant(idx) {
    const dep = dependents[idx];
    if (confirm(`هل متأكد من حذف ${dep.name}؟`)) {
        dependents.splice(idx, 1);
        const list = document.getElementById('dependents-list');
        
        if (dependents.length === 0) {
            list.innerHTML = '<div class="col-span-full text-center text-slate-500 py-10">لا يوجد أفراد مضافين في أسرتك حالياً.</div>';
        } else {
            location.reload();
        }
        
        if (typeof showSystemMessage === 'function') {
            showSystemMessage('نجاح', 'تم حذف التابع بنجاح.');
        } else {
            alert('تم الحذف بنجاح');
        }
    }
}