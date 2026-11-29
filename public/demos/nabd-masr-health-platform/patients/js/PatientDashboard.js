/**
 * PatientDashboard.js
 * مسؤول عن:
 * - تحميل بيانات المريض
 * - عرض Loading Spinner
 * - عرض رسائل الخطأ
 * - إعادة استخدام الكروت (Card Components)
 */

// ==========================================
// UI Components - مكونات قابلة لإعادة الاستخدام
// ==========================================

/**
 * إنشاء كرت موعد
 * @param {Object} appointment - بيانات الموعد
 * @returns {string} HTML للكرت
 */
function createAppointmentCard(appointment) {
    return `
        <div class="fade-in p-4 border border-slate-100 rounded-xl bg-gradient-to-r from-blue-50 to-slate-50 flex justify-between items-center hover:shadow-md hover:border-blue-200 transition group cursor-pointer">
            <div>
                <h3 class="font-bold text-slate-800 group-hover:text-blue-600 transition">${appointment.doctor_name || 'طبيب'}</h3>
                <p class="text-sm text-slate-500">${appointment.specialty || 'تخصص'}</p>
            </div>
            <div class="text-left">
                <div class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                    <p class="font-bold text-blue-700">${appointment.date}</p>
                </div>
                <div class="flex items-center gap-2 mt-1">
                    <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 2m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <p class="text-sm text-slate-500">${appointment.time || 'لم يحدد'}</p>
                </div>
            </div>
        </div>
    `;
}

/**
 * عرض رسالة خطأ جميلة
 * @param {string} message - نص الرسالة
 * @param {HTMLElement} container - المكان المراد عرض الخطأ فيه
 */
function showError(message, container) {
    container.innerHTML = `
        <div class="fade-in bg-red-50 border-l-4 border-red-500 rounded-lg p-4 flex items-start gap-3">
            <svg class="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <div>
                <p class="font-bold text-red-800">حدث خطأ</p>
                <p class="text-sm text-red-700 mt-1">${message}</p>
            </div>
        </div>
    `;
    container.classList.remove('hidden');
}

/**
 * عرض رسالة فارغة (لا توجد بيانات)
 * @param {string} message - نص الرسالة
 * @param {HTMLElement} container - المكان المراد عرض الرسالة فيه
 */
function showEmptyState(message, container) {
    container.innerHTML = `
        <div class="fade-in text-center py-8">
            <svg class="w-12 h-12 text-slate-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <p class="text-slate-400 font-semibold">${message}</p>
        </div>
    `;
}

/**
 * إظهار نص التحميل
 * @param {HTMLElement} loaderContainer - مكان عرض التحميل
 */
function showLoader(loaderContainer) {
    loaderContainer.innerHTML = `
        <div class="flex flex-col items-center justify-center gap-3">
            <div class="spinner"></div>
            <p class="text-slate-500 text-sm font-semibold">جاري تحميل البيانات...</p>
        </div>
    `;
    loaderContainer.classList.remove('hidden');
}

/**
 * إخفاء التحميل
 * @param {HTMLElement} loaderContainer - مكان التحميل
 */
function hideLoader(loaderContainer) {
    loaderContainer.classList.add('hidden');
}

// DEMO data used when no backend is configured (see js/app-config.js)
const DEMO_PATIENT = {
    name: 'أحمد محمود سليمان',
    appointments: [
        { doctor_name: 'د. هدى عبد الله', specialty: 'باطنة', date: 'الأحد 12 يناير', time: '10:30 صباحاً' },
        { doctor_name: 'د. خالد سليم', specialty: 'قلب وأوعية دموية', date: 'الثلاثاء 21 يناير', time: '01:00 مساءً' }
    ]
};

// ==========================================
// Main Functions
// ==========================================

/**
 * تحميل بيانات الموعد من الخادم
 */
async function loadAppointments() {
    const loaderEl = document.getElementById('appointments-loader');
    const errorEl = document.getElementById('appointments-error');
    const appointmentsEl = document.getElementById('upcoming-appointments');

    showLoader(loaderEl);
    errorEl.classList.add('hidden');
    appointmentsEl.innerHTML = '';

    try {
        let data;
        const apiBase = (window.NABD_CONFIG && window.NABD_CONFIG.API_BASE) || '';
        if (apiBase) {
            const response = await fetch(`${apiBase}/api/patient`, {
                method: 'GET',
                credentials: 'include'
            });

            if (!response.ok) {
                throw new Error(`خطأ ${response.status}: فشل تحميل المواعيد`);
            }

            data = await response.json();
        } else {
            // DEMO mode: no backend configured, use mock data
            data = DEMO_PATIENT;
        }

        // تحديث اسم المريض
        const patientNameEl = document.getElementById('patient-name');
        if (data.name || data.patientName) {
            patientNameEl.textContent = data.name || data.patientName;
            localStorage.setItem('patientName', data.name || data.patientName);
        }

        hideLoader(loaderEl);

        // معالجة المواعيد
        if (data.appointments && data.appointments.length > 0) {
            appointmentsEl.innerHTML = data.appointments
                .map(appointment => createAppointmentCard(appointment))
                .join('');
        } else {
            showEmptyState('لا توجد مواعيد قادمة بعد. حجز موعد جديد', appointmentsEl);
        }

    } catch (error) {
        hideLoader(loaderEl);
        console.error('❌ خطأ في تحميل المواعيد:', error);
        showError(
            error.message || 'حدث خطأ أثناء تحميل المواعيد. تحقق من الاتصال بالخادم.',
            errorEl
        );
    }
}

/**
 * معالجة تحميل صورة المريض
 */
function previewImage(event) {
    const reader = new FileReader();
    reader.onload = function() {
        document.getElementById('profile-img').src = reader.result;
        localStorage.setItem('profilePhoto', reader.result);
    };
    if (event.target.files[0]) {
        reader.readAsDataURL(event.target.files[0]);
    }
}

/**
 * معالجة تسجيل الخروج
 */
function handleLogout() {
    localStorage.removeItem('user');
    localStorage.removeItem('patientName');
    localStorage.removeItem('profilePhoto');
    window.location.href = '../index.html';
}

// ==========================================
// Initialization
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // استرجاع البيانات المحفوظة
    const patientNameEl = document.getElementById('patient-name');
    const profileImg = document.getElementById('profile-img');
    const user = JSON.parse(localStorage.getItem('user'));

    if (user && user.name) {
        patientNameEl.textContent = user.name;
    }

    const savedPhoto = localStorage.getItem('profilePhoto');
    if (savedPhoto) {
        profileImg.src = savedPhoto;
    }

    // تحميل البيانات من الخادم
    loadAppointments();

    // إضافة مستمع للصور
    document.getElementById('photo-upload')?.addEventListener('change', previewImage);
});