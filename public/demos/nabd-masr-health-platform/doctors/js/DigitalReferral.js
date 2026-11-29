/**
 * ملف DigitalReferral.js
 * يعالج نموذج إحالة المرضى
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('referralForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (typeof showSystemMessage === 'function') {
                showSystemMessage(
                    'تم إرسال الإحالة',
                    'تم تسجيل طلب الإحالة في ملف المريض. سيتمكن المريض من رؤية الطلب في حسابه والتوجه للجهة المطلوبة.',
                    'DoctorDashboard.html'
                );
            } else {
                alert('تم الإرسال بنجاح.');
            }
        });
    }
});