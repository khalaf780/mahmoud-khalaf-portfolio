/**
 * ملف index.js
 * يحتوي على الوظائف المشتركة (المودال + فحص حالة تسجيل الدخول)
 */

// 1. نظام الرسائل المنبثقة (Modal)
function showSystemMessage(title, message, redirectUrl = null) {
    let modal = document.getElementById('shared-system-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'shared-system-modal';
        modal.className = 'fixed inset-0 bg-slate-900 bg-opacity-50 hidden items-center justify-center z-[100]';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl transform scale-95 opacity-0 transition-all duration-300" id="shared-modal-content">
                <h3 id="shared-modal-title" class="text-xl font-bold text-slate-800 mb-2"></h3>
                <p id="shared-modal-message" class="text-slate-600 mb-6 leading-relaxed"></p>
                <button id="shared-modal-btn" class="w-full bg-rose-600 text-white font-bold py-3 px-4 rounded-xl hover:bg-rose-700 transition">حسناً</button>
            </div>
        `;
        document.body.appendChild(modal);
    }

    document.getElementById('shared-modal-title').innerText = title;
    document.getElementById('shared-modal-message').innerText = message;
    
    document.getElementById('shared-modal-btn').onclick = function() {
        closeSystemMessage();
        if (redirectUrl) window.location.href = redirectUrl;
    };

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => {
        document.getElementById('shared-modal-content').classList.remove('scale-95', 'opacity-0');
        document.getElementById('shared-modal-content').classList.add('scale-100', 'opacity-100');
    }, 10);
}

function closeSystemMessage() {
    const modal = document.getElementById('shared-system-modal');
    const content = document.getElementById('shared-modal-content');
    if (modal && content) {
        content.classList.remove('scale-100', 'opacity-100');
        content.classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }, 300);
    }
}

// 2. نظام فحص حالة الدخول الشامل (Global Auth State)
function checkLoginState() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userName = localStorage.getItem('userName') || 'مستخدم';
    const userRole = localStorage.getItem('userRole');

    // تحديد مسار لوحة التحكم حسب نوع المستخدم
    let dashboardUrl = 'profile.html';
    if (userRole === 'admin') dashboardUrl = 'AdminDashboard.html';
    else if (userRole === 'patient') dashboardUrl = 'profile.html';

    // حماية: إذا كان مسجل دخول وحاول فتح صفحة (تسجيل الدخول أو حساب جديد)، وجهه للوحة التحكم فوراً!
    const currentPath = window.location.pathname;
    if (isLoggedIn === 'true' && (currentPath.includes('login.html') || currentPath.includes('register.html'))) {
        window.location.href = dashboardUrl;
        return;
    }

    const navMenu = document.getElementById('nav-menu');
    const heroButtons = document.getElementById('hero-buttons');

    // تغيير واجهة المستخدم إذا كان مسجل الدخول
    if (isLoggedIn === 'true') {
        
        // تغيير شريط التصفح (Navbar)
        if (navMenu) {
            navMenu.innerHTML = `
                <a href="index.html" class="text-slate-600 hover:text-rose-600 px-3 py-2 font-medium">الرئيسية</a>
                <a href="profile.html" class="text-slate-700 hover:text-rose-600 font-bold px-3 py-2 transition">مرحباً بك، ${userName}</a>
                <a href="${dashboardUrl}" class="bg-slate-50 text-slate-700 hover:bg-slate-100 px-4 py-2 rounded-lg font-semibold border border-slate-200 transition">لوحة التحكم</a>
                <button onclick="logoutUser()" class="bg-rose-600 text-white hover:bg-rose-700 px-4 py-2 rounded-lg font-semibold shadow-md transition">خروج</button>
            `;
        }

        // تغيير الأزرار الكبيرة في الرئيسية (index.html)
        if (heroButtons) {
            heroButtons.innerHTML = `
                <a href="${dashboardUrl}" class="px-8 py-4 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-lg font-bold shadow-lg shadow-rose-200 transition transform hover:-translate-y-1">
                    الذهاب إلى لوحة التحكم
                </a>
                <a href="profile.html" class="px-8 py-4 bg-white border-2 border-slate-200 hover:border-rose-300 hover:text-rose-700 text-slate-700 rounded-xl text-lg font-bold shadow-sm transition transform hover:-translate-y-1">
                    ملفي الشخصي
                </a>
            `;
        }
    }
}

// 3. دالة تسجيل الخروج
function logoutUser() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    
    showSystemMessage(
        'تسجيل الخروج',
        'تم تسجيل خروجك من المنصة بأمان.',
        'index.html' // إعادة توجيه للرئيسية ليعود شكلها كما كان
    );
}

// تنفيذ الفحص بمجرد تحميل أي صفحة بها هذا الملف
document.addEventListener('DOMContentLoaded', checkLoginState);