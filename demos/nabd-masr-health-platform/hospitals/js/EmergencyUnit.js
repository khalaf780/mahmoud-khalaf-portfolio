/**
 * ملف EmergencyUnit.js
 * مخصص للبحث السريع عن البيانات الحيوية للمريض في حالات الطوارئ (Lifesaving info)
 */

const erDatabase = {
    '29001010100011': {
        name: 'أحمد محمود سليمان',
        dob: 'مواليد: 01/01/1990 (36 سنة)',
        bloodType: 'O+',
        allergy: 'البنسلين',
        chronic: 'السكري (النوع الأول)'
    },
    '28501010100022': {
        name: 'سارة عبد الرحمن علي',
        dob: 'مواليد: 01/01/1985 (41 سنة)',
        bloodType: 'A-',
        allergy: 'لا يوجد',
        chronic: 'الضغط'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('er-nid');
    const searchBtn = document.getElementById('er-search-btn');
    const dataSection = document.getElementById('er-data');

    searchBtn.addEventListener('click', () => {
        const nid = searchInput.value.trim();
        
        if (nid.length !== 14) {
            alert('يرجى إدخال رقم قومي صحيح للبحث.');
            return;
        }

        const patient = erDatabase[nid];
        
        if (patient) {
            // حقن البيانات في واجهة الطوارئ
            document.getElementById('er-name').innerText = patient.name;
            document.getElementById('er-dob').innerText = patient.dob;
            document.getElementById('er-blood').innerText = patient.bloodType;
            document.getElementById('er-allergy').innerText = patient.allergy;
            document.getElementById('er-chronic').innerText = patient.chronic;

            // إظهار القسم بأنيميشن
            dataSection.classList.remove('hidden');
        } else {
            alert('المريض غير مسجل، سيتم إدخاله كـ "مجهول" مؤقتاً.');
            dataSection.classList.add('hidden');
        }
    });

    // تفعيل البحث عند الضغط على مفتاح Enter
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
});