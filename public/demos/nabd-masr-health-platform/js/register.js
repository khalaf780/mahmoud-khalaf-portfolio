/**
 * ملف register.js
 * مخصص لمعالجة أحداث صفحة إنشاء الحساب وتغيير الحقول ديناميكياً (register.html)
 */

document.addEventListener('DOMContentLoaded', () => {
    
    const roleSelect = document.getElementById('account-role');
    const registerForm = document.getElementById('registerForm');

    // 1. مراقبة تغيير القائمة المنسدلة لإظهار الحقول المناسبة
    if (roleSelect) {
        roleSelect.addEventListener('change', function() {
            const role = this.value;
            
            // جلب عناصر الحقول
            const doctorFields = document.getElementById('doctor-fields');
            const pharmacyFields = document.getElementById('pharmacy-fields');
            const hospitalFields = document.getElementById('hospital-fields');
            
            // إخفاء الجميع أولاً وإزالة خاصية الإلزام (required)
            doctorFields.style.display = 'none';
            document.getElementById('doc-syndicate').removeAttribute('required');
            
            pharmacyFields.style.display = 'none';
            document.getElementById('phar-license').removeAttribute('required');
            
            hospitalFields.style.display = 'none';
            document.getElementById('hos-license').removeAttribute('required');

            // إظهار الحقل المطلوب وتفعيله بناءً على الدور
            if (role === 'doctor') {
                doctorFields.style.display = 'block';
                document.getElementById('doc-syndicate').setAttribute('required', 'true');
            } else if (role === 'pharmacy') {
                pharmacyFields.style.display = 'block';
                document.getElementById('phar-license').setAttribute('required', 'true');
            } else if (role === 'hospital') {
                hospitalFields.style.display = 'block';
                document.getElementById('hos-license').setAttribute('required', 'true');
            }
        });
    }

    // 2. معالجة إرسال نموذج التسجيل
    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const role = document.getElementById('account-role').value;
            
            if(!role) {
                showSystemMessage('تنبيه هام', 'يرجى تحديد صفتك في النظام أولاً من القائمة المنسدلة أعلى النموذج.');
                return;
            }

            // محاكاة إرسال البيانات للسيرفر ونجاح التسجيل
            showSystemMessage(
                'تم إنشاء الحساب', 
                'تم تسجيل بياناتك بنجاح في منظومة "نبض مصر". يمكنك الآن تسجيل الدخول باستخدام رقمك القومي وكلمة المرور.',
                'login.html' // توجيه لصفحة الدخول بعد الإغلاق
            );
            
            // إعادة تعيين النموذج
            registerForm.reset();
            roleSelect.dispatchEvent(new Event('change')); // لإعادة إخفاء الحقول الديناميكية
        });
    }
});