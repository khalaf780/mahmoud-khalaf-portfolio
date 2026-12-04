/**
 * ملف BookAppointment.js
 * يعالج نموذج حجز المواعيد ويظهر رسالة نجاح
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('bookingForm');
    const dateInput = document.getElementById('appointmentDate');
    const submitBtn = document.getElementById('submitBtn');
    const messageContainer = document.getElementById('messageContainer');
    
    // منع اختيار تاريخ قديم
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // منع إعادة تحميل الصفحة
            
            // مسح أي رسالة سابقة
            messageContainer.innerHTML = '';
            
            // التحقق من الحقول المطلوبة
            const specialty = document.getElementById('specialty').value;
            const appointmentDate = dateInput.value;
            
            if (!specialty || !appointmentDate) {
                showMessage('الرجاء ملء جميع الحقول المطلوبة', 'error');
                return;
            }
            
            // تعطيل الزر أثناء الطلب
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.6';
            submitBtn.style.cursor = 'not-allowed';
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'جاري المعالجة...';
            
            // محاكاة طلب الخادم (يمكن استبداله برابط API فعلي)
            setTimeout(() => {
                // استخدام الدالة المشتركة لإظهار نافذة منبثقة بنجاح الحجز
                if (typeof showSystemMessage === 'function') {
                    showSystemMessage(
                        'تم تأكيد الحجز',
                        'تم حجز موعدك بنجاح. ستصلك رسالة نصية (SMS) بتفاصيل الموعد واسم الطبيب.',
                        'PatientDashboard.html'
                    );
                } else {
                    showMessage('تم حجز موعدك بنجاح ✓', 'success');
                    setTimeout(() => {
                        window.location.href = 'PatientDashboard.html';
                    }, 2000);
                }
                
                // إعادة تفعيل الزر
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.cursor = 'pointer';
                submitBtn.textContent = originalText;
            }, 1500);
        });
    }
    
    // دالة لعرض الرسائل
    function showMessage(text, type) {
        const colors = {
            success: 'bg-green-100 border-green-400 text-green-800',
            error: 'bg-red-100 border-red-400 text-red-800'
        };
        
        const message = document.createElement('div');
        message.className = `border-l-4 p-4 rounded ${colors[type] || colors.error}`;
        message.textContent = text;
        messageContainer.appendChild(message);
    }
});