/**
 * TriageSystem.js
 * Mock triage board: renders sample ER patients into red / yellow / green columns.
 */
const triagePatients = [
    { level: 'red',    name: 'مريض مجهول (حادث سيارة)', complaint: 'إصابات متعددة', vitals: 'ضغط 80/50 - نبض 130', wait: 0 },
    { level: 'red',    name: 'محمود إبراهيم',            complaint: 'توقف تنفس محتمل',  vitals: 'أكسجين 82%',          wait: 0 },
    { level: 'yellow', name: 'سارة عبد الرحمن',          complaint: 'ألم صدر',          vitals: 'ضغط 150/95 - نبض 105', wait: 8 },
    { level: 'yellow', name: 'ياسين أحمد',               complaint: 'كسر مضاعف بالساق', vitals: 'ضغط 120/80 - نبض 98',  wait: 12 },
    { level: 'green',  name: 'منى طارق',                 complaint: 'التواء في الكاحل', vitals: 'مستقرة',               wait: 45 },
    { level: 'green',  name: 'عمرو علي',                 complaint: 'ارتفاع طفيف بالحرارة', vitals: 'حرارة 38.1',       wait: 70 }
];

const triageStyles = {
    red:    'bg-white border-rose-200',
    yellow: 'bg-white border-amber-200',
    green:  'bg-white border-emerald-200'
};

document.addEventListener('DOMContentLoaded', () => {
    ['red', 'yellow', 'green'].forEach((level) => {
        const column = document.getElementById(`triage-${level}`);
        if (!column) return;

        const patients = triagePatients.filter((p) => p.level === level);
        column.innerHTML = patients.length
            ? patients.map((p) => `
                <div class="${triageStyles[level]} border rounded-xl p-4 shadow-sm">
                    <p class="font-bold text-slate-800">${p.name}</p>
                    <p class="text-sm text-slate-600 mt-1">${p.complaint}</p>
                    <p class="text-xs text-slate-500 mt-2 font-mono" dir="ltr">${p.vitals}</p>
                    <p class="text-xs text-slate-400 mt-1">وقت الانتظار: ${p.wait} دقيقة</p>
                </div>`).join('')
            : '<p class="text-center text-slate-400 text-sm py-4">لا توجد حالات</p>';
    });
});