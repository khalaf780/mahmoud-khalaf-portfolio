/**
 * ملف profile.js
 * مخصص لعرض بيانات المستخدم واستخراج المعلومات من الرقم القومي برمجياً
 */

// 1. أكواد المحافظات حسب الرقم القومي المصري
const governorates = {
    '01': 'القاهرة', '02': 'الإسكندرية', '03': 'بورسعيد', '04': 'السويس',
    '11': 'دمياط', '12': 'الدقهلية', '13': 'الشرقية', '14': 'القليوبية',
    '15': 'كفر الشيخ', '16': 'الغربية', '17': 'المنوفية', '18': 'البحيرة',
    '19': 'الإسماعيلية', '21': 'الجيزة', '22': 'بني سويف', '23': 'الفيوم',
    '24': 'المنيا', '25': 'أسيوط', '26': 'سوهاج', '27': 'قنا',
    '28': 'أسوان', '29': 'الأقصر', '31': 'البحر الأحمر', '32': 'الوادي الجديد',
    '33': 'مطروح', '34': 'شمال سيناء', '35': 'جنوب سيناء', '88': 'خارج الجمهورية'
};

// 2. خوارزمية تحليل الرقم القومي
function analyzeNationalID(nid) {
    if (!nid || nid.length !== 14) return null;

    // استخراج القرن (2 = 1900, 3 = 2000)
    const centuryCode = nid.charAt(0);
    const yearPrefix = centuryCode === '2' ? '19' : '20';
    
    // استخراج تاريخ الميلاد (YYMMDD)
    const year = yearPrefix + nid.substring(1, 3);
    const month = nid.substring(3, 5);
    const day = nid.substring(5, 7);
    
    // استخراج كود المحافظة
    const govCode = nid.substring(7, 9);
    
    // استخراج النوع (الرقم 13)
    const genderCode = parseInt(nid.charAt(12));
    const gender = genderCode % 2 !== 0 ? 'ذكر' : 'أنثى';

    return {
        dateOfBirth: `${year}-${month}-${day}`,
        governorate: governorates[govCode] || 'غير معروف',
        gender: gender
    };
}

// 3. بيانات وهمية للمستخدمين (للتجربة) بما فيها المستشفى
const mockUsers = {
    patient: {
        role: 'patient',
        name: 'أحمد محمود سليمان',
        nid: '29001010100011',
        phone: '01000000001',
        roleText: 'مواطن / مريض',
        roleColor: 'bg-blue-100 text-blue-700'
    },
    doctor: {
        role: 'doctor',
        name: 'د. يوسف حسن علي',
        nid: '28001010100051',
        phone: '01000000002',
        roleText: 'طبيب استشاري',
        roleColor: 'bg-emerald-100 text-emerald-700',
        specialty: 'جراحة قلب وأوعية دموية',
        syndicateNo: '15984'
    },
    pharmacy: {
        role: 'pharmacy',
        name: 'صيدلية النور (فرع المعادي)',
        nid: '30501010200062',
        phone: '01000000003',
        roleText: 'صيدلية معتمدة',
        roleColor: 'bg-teal-100 text-teal-700',
        manager: 'د. عمرو زكي',
        license: 'PH-10293'
    },
    hospital: {
        role: 'hospital',
        name: 'مستشفى النيل التخصصي',
        nid: '27501010100071',
        phone: '01000000004',
        roleText: 'مستشفى / مركز طبي',
        roleColor: 'bg-rose-100 text-rose-700',
        manager: 'د. طارق نور الدين',
        license: 'HOS-045'
    }
};

// 4. دالة عرض البيانات في الصفحة
function renderProfile(roleKey) {
    const user = mockUsers[roleKey];
    if (!user) return;

    // تعبئة البيانات الأساسية
    document.getElementById('profile-name').innerText = user.name;
    document.getElementById('profile-phone').innerText = user.phone;
    document.getElementById('profile-nid').innerText = user.nid;
    
    const badge = document.getElementById('profile-role-badge');
    badge.innerText = user.roleText;
    badge.className = `inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${user.roleColor}`;

    // تحليل الرقم القومي وعرض النتائج
    const extractedData = analyzeNationalID(user.nid);
    if (extractedData) {
        document.getElementById('profile-dob').innerText = extractedData.dateOfBirth;
        document.getElementById('profile-gender').innerText = extractedData.gender;
        document.getElementById('profile-gov').innerText = extractedData.governorate;
    }

    // التحكم في الكارت المهني
    const profCard = document.getElementById('professional-card');
    const profContent = document.getElementById('professional-content');
    
    if (user.role === 'patient') {
        profCard.classList.add('hidden'); // إخفاء الكارت للمريض
    } else {
        profCard.classList.remove('hidden'); // إظهاره للمهن الأخرى
        
        if (user.role === 'doctor') {
            profContent.innerHTML = `
                <div>
                    <p class="text-sm text-slate-500 mb-1">التخصص الطبي</p>
                    <p class="font-bold text-slate-800">${user.specialty}</p>
                </div>
                <div>
                    <p class="text-sm text-slate-500 mb-1">رقم قيد النقابة</p>
                    <p class="font-mono text-lg text-slate-800 bg-emerald-50 p-2 rounded border border-emerald-100">${user.syndicateNo}</p>
                </div>
            `;
        } else if (user.role === 'pharmacy') {
            profContent.innerHTML = `
                <div>
                    <p class="text-sm text-slate-500 mb-1">المدير المسؤول</p>
                    <p class="font-bold text-slate-800">${user.manager}</p>
                </div>
                <div>
                    <p class="text-sm text-slate-500 mb-1">رقم الترخيص (وزارة الصحة)</p>
                    <p class="font-mono text-lg text-slate-800 bg-teal-50 p-2 rounded border border-teal-100">${user.license}</p>
                </div>
            `;
        } else if (user.role === 'hospital') {
            profContent.innerHTML = `
                <div>
                    <p class="text-sm text-slate-500 mb-1">المدير العام / المسؤول</p>
                    <p class="font-bold text-slate-800">${user.manager}</p>
                </div>
                <div>
                    <p class="text-sm text-slate-500 mb-1">كود المنشأة الطبية</p>
                    <p class="font-mono text-lg text-slate-800 bg-rose-50 p-2 rounded border border-rose-100">${user.license}</p>
                </div>
            `;
        }
    }
}

// 5. تهيئة الصفحة عند التحميل
document.addEventListener('DOMContentLoaded', () => {
    // عرض بيانات المريض كافتراضي
    renderProfile('patient');

    // تفعيل أداة التبديل (لأغراض الاختبار)
    const switcher = document.getElementById('role-switcher');
    if (switcher) {
        switcher.addEventListener('change', (e) => {
            renderProfile(e.target.value);
        });
    }
});