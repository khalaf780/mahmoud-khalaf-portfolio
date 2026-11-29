/**
 * ملف OrderTests.js
 * لإرسال طلب الفحوصات والأشعة لملف المريض
 */

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const nidParam = urlParams.get('nid');
    if (nidParam) {
        document.getElementById('patient-nid').value = nidParam;
    }

    const form = document.getElementById('orderTestsForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (typeof showSystemMessage === 'function') {
                showSystemMessage(
                    'تم إصدار الطلب بنجاح', 
                    'تم إرسال طلب الفحوصات لملف المريض. بمجرد أن يزور أي معمل وتظهر النتيجة، ستصلك رسالة في "صندوق النتائج".', 
                    'DoctorDashboard.html'
                );
            } else {
                alert('تم الإصدار بنجاح.');
            }
        });
    }
});