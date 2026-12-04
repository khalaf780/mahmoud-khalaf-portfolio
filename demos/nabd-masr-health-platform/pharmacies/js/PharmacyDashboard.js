/**
 * PharmacyDashboard.js
 * يعرض:
 * - KPI Cards احترافية مع مؤشرات الأداء
 * - جدول روشتات مع Status Indicators متقدمة
 * - Refresh Button مع Loading Animation
 * - Error Handling واحترافية عالية
 */

// ==========================================
// MockData و Config
// ==========================================

const recentDispenses = [
    { id: 'RX-5541092', time: 'منذ 10 دقائق', nid: '29001010100011', doctor: 'د. خالد سليم', status: 'مكتمل' },
    { id: 'RX-8839201', time: 'منذ 45 دقيقة', nid: '28501010100022', doctor: 'د. هدى عبد الله', status: 'مكتمل' },
    { id: 'RX-1122334', time: 'منذ ساعتين', nid: '30201010100031', doctor: 'د. يوسف حسن', status: 'مكتمل جزئياً' },
    { id: 'RX-7654321', time: 'منذ 3 ساعات', nid: '29601010100131', doctor: 'د. فاطمة أحمد', status: 'مكتمل' },
    { id: 'RX-9876543', time: 'منذ 4 ساعات', nid: '28801010100142', doctor: 'د. علي محمد', status: 'قيد المعالجة' }
];

let isRefreshing = false;

// ==========================================
// Helper Functions
// ==========================================

/**
 * إنشاء Status Badge احترافي
 * @param {string} status - حالة الروشتة
 * @returns {string} HTML للـ Badge
 */
function createStatusBadge(status) {
    const statusConfig = {
        'مكتمل': {
            class: 'bg-teal-100 text-teal-700 border border-teal-200',
            icon: '✓',
            label: 'مكتمل'
        },
        'مكتمل جزئياً': {
            class: 'bg-amber-100 text-amber-700 border border-amber-200',
            icon: '⚠',
            label: 'مكتمل جزئياً'
        },
        'قيد المعالجة': {
            class: 'bg-blue-100 text-blue-700 border border-blue-200',
            icon: '⏳',
            label: 'قيد المعالجة',
            animate: true
        }
    };

    const config = statusConfig[status] || statusConfig['مكتمل'];
    const animation = config.animate ? 'status-pulse' : '';

    return `
        <span class="px-3 py-1.5 rounded-lg text-xs font-bold ${config.class} flex items-center gap-1 w-fit ${animation}">
            <span>${config.icon}</span>
            ${config.label}
        </span>
    `;
}

/**
 * إنشاء صف الجدول
 * @param {Object} rx - بيانات الروشتة
 * @returns {string} HTML للصف
 */
function createTableRow(rx) {
    return `
        <tr class="hover:bg-slate-50 transition fade-in">
            <td class="px-4 py-4 font-mono text-sm font-bold text-teal-600">${rx.id}</td>
            <td class="px-4 py-4 text-sm text-slate-600">
                <div class="flex items-center gap-1">
                    <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 2m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    ${rx.time}
                </div>
            </td>
            <td class="px-4 py-4 font-mono text-sm text-slate-600 bg-slate-50 rounded">${rx.nid}</td>
            <td class="px-4 py-4 text-sm font-semibold text-slate-800">${rx.doctor}</td>
            <td class="px-4 py-4">
                ${createStatusBadge(rx.status)}
            </td>
        </tr>
    `;
}

/**
 * عرض رسالة خطأ
 */
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.innerHTML = `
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
    errorDiv.classList.remove('hidden');

    // إخفاء الرسالة بعد 5 ثوان
    setTimeout(() => {
        errorDiv.classList.add('hidden');
    }, 5000);
}

/**
 * تحديث آخر وقت تحديث
 */
function updateLastRefresh() {
    const lastUpdateEl = document.getElementById('lastUpdate');
    const now = new Date();
    const time = now.toLocaleTimeString('ar-EG', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true
    });
    lastUpdateEl.textContent = `آخر تحديث: ${time}`;
}

// ==========================================
// Main Functions
// ==========================================

/**
 * تحميل بيانات الجدول
 */
async function loadTableData() {
    const tableLoader = document.getElementById('tableLoader');
    const tableBody = document.getElementById('recent-prescriptions');

    tableLoader.classList.remove('hidden');
    tableBody.innerHTML = '';

    try {
        // محاكاة تأخير الخادم
        await new Promise(resolve => setTimeout(resolve, 800));

        // في التطبيق الحقيقي، ستكون هذه طلب API
        // const response = await fetch(`${API_BASE}/api/pharmacy/prescriptions`);

        tableLoader.classList.add('hidden');
        tableBody.innerHTML = recentDispenses
            .map(rx => createTableRow(rx))
            .join('');

        updateLastRefresh();

    } catch (error) {
        tableLoader.classList.add('hidden');
        showError('فشل تحميل بيانات الروشتات. تحقق من الاتصال بالخادم.');
        console.error('❌ خطأ في تحميل البيانات:', error);
    }
}

/**
 * تحديث لوحة التحكم
 */
async function refreshDashboard() {
    if (isRefreshing) return;

    isRefreshing = true;
    const refreshBtn = document.getElementById('refreshBtn');
    const refreshIcon = document.getElementById('refreshIcon');
    const refreshText = document.getElementById('refreshText');

    // تفعيل حالة التحميل
    refreshBtn.disabled = true;
    refreshIcon.classList.add('refresh-spinning');
    refreshText.textContent = 'جاري التحديث...';
    refreshBtn.classList.remove('hover:bg-slate-700');

    try {
        // محاكاة طلب الخادم
        await new Promise(resolve => setTimeout(resolve, 1500));

        // إعادة تحميل البيانات
        await loadTableData();

        // تأثير نجاح
        refreshIcon.classList.remove('refresh-spinning');
        refreshText.textContent = 'تم التحديث';

        setTimeout(() => {
            refreshIcon.classList.add('refresh-spinning');
            refreshText.textContent = 'تحديث';
            refreshBtn.disabled = false;
            refreshBtn.classList.add('hover:bg-slate-700');
            isRefreshing = false;
        }, 1000);

    } catch (error) {
        showError('فشل تحديث البيانات');
        console.error('❌ خطأ في التحديث:', error);

        refreshIcon.classList.remove('refresh-spinning');
        refreshText.textContent = 'تحديث';
        refreshBtn.disabled = false;
        refreshBtn.classList.add('hover:bg-slate-700');
        isRefreshing = false;
    }
}

// ==========================================
// Initialization
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // تحميل البيانات الأولية
    loadTableData();

    // إضافة مستمع لزر التحديث
    const refreshBtn = document.getElementById('refreshBtn');
    refreshBtn?.addEventListener('click', refreshDashboard);

    // تحديث البيانات تلقائياً كل 5 دقائق
    setInterval(() => {
        if (!isRefreshing) {
            loadTableData();
        }
    }, 5 * 60 * 1000);
});