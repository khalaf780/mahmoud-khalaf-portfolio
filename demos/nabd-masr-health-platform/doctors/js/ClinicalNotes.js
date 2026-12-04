/**
 * ملف ClinicalNotes.js
 * لمعالجة تدوين الملاحظات السريرية وحفظها
 */

document.addEventListener('DOMContentLoaded', () => {
    // التقاط الرقم القومي من الرابط إن وُجد
    const urlParams = new URLSearchParams(window.location.search);
    const nidParam = urlParams.get('nid');
    if (nidParam) {
        document.getElementById('patient-nid').value = nidParam;
    }

    const form = document.getElementById('clinicalNotesForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const isHidden = document.getElementById('hide-note').checked;
            let msg = 'تم حفظ الملاحظات السريرية (SOAP) بنجاح في ملف المريض الزمني.';
            if (isHidden) {
                msg += ' تم وضع علامة "سري"، ولن تظهر هذه الملاحظة في واجهة المريض.';
            }

            if (typeof showSystemMessage === 'function') {
                showSystemMessage('تم الحفظ', msg, 'DoctorDashboard.html');
            } else {
                alert('تم الحفظ بنجاح.');
            }
        });
    }
});