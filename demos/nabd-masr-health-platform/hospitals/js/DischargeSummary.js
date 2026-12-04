/**
 * DischargeSummary.js
 * Mock handler: the form is not sent to any server in the demo. It only confirms the action.
 */
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('dischargeForm');
    if (!form) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (typeof showSystemMessage === 'function') {
            showSystemMessage(
                'تم إصدار ملخص الخروج',
                'تم حفظ ملخص الخروج وإرساله إلى السجل الطبي الموحد للمريض (محاكاة - بيانات تجريبية).',
                'HospitalDashboard.html'
            );
        } else {
            alert('تم إصدار ملخص الخروج (محاكاة).');
        }
        form.reset();
    });
});