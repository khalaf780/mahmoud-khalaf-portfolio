// --- 1. MOCK DATA & STATE ---
const APP_STATE = {
    loading: true,
    isDark: false,
    searchQuery: '',
    selectedGov: 'القاهرة',
    governorates: [
        { id: 1, name: "القاهرة", status: "مستقرة", efficiency: 94, color: "emerald" },
        { id: 2, name: "الجيزة", status: "انتباه", efficiency: 81, color: "amber" },
        { id: 3, name: "الإسكندرية", status: "مستقرة", efficiency: 91, color: "blue" },
        { id: 4, name: "أسيوط", status: "تحت الرصد", efficiency: 72, color: "rose" },
        { id: 5, name: "سوهاج", status: "مستقرة", efficiency: 85, color: "emerald" },
        { id: 6, name: "المنوفية", status: "انتباه", efficiency: 82, color: "amber" },
        { id: 7, name: "البحيرة", status: "مستقرة", efficiency: 89, color: "blue" }
    ],
    hospitals: [
        { id: "H-102", name: "مستشفى القاهرة العام", depts: "رعاية، طوارئ، حضانات", occupancy: 70, status: "يعمل بكفاءة", type: "success" },
        { id: "H-405", name: "مستشفى التأمين الصحي", depts: "غسيل كلوي، رعاية مركزة", occupancy: 88, status: "ضغط عالي", type: "warning" },
        { id: "H-332", name: "مركز القلب التخصصي", depts: "جراحة قلب، قسطرة", occupancy: 45, status: "يعمل بكفاءة", type: "success" },
        { id: "H-881", name: "مستشفى الحميات", depts: "عزل، طوارئ، باطنة", occupancy: 96, status: "حالة حرجة", type: "danger" }
    ],  
    kpis: [
        { label: "إجمالي المنشآت", value: "5,432", sub: "+12 شهرياً", color: "blue" },
        { label: "إشغال الرعايات", value: "78.4%", sub: "ضمن المعدل", color: "emerald" },
        { label: "بلاغات نشطة", value: "142", sub: "فوري", color: "rose" },
        { label: "قوائم الانتظار", value: "920K", sub: "قيد المعالجة", color: "amber" },
        { label: "كفاءة المنظومة", value: "92%", sub: "ممتاز", color: "indigo" },
        { label: "تنبيهات حرجة", value: "08", sub: "متابعة", color: "rose" }
    ]
};

// --- 2. CORE FUNCTIONS ---
function init() {
    // استعادة الوضع الليلي
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
        document.documentElement.classList.add('dark');
        APP_STATE.isDark = true;
    }

    renderSidebar();
    renderKPIs();
    renderHospitals();
    initCharts();
    startClock();
    setupEventListeners();
    
    setTimeout(() => {
        const overlay = document.getElementById('loading-overlay');
        overlay.classList.add('opacity-0');
        setTimeout(() => overlay.style.display = 'none', 500);
    }, 3000);
}

function startClock() {
    setInterval(() => {
        const now = new Date();
        document.getElementById('system-clock').innerText = now.toLocaleTimeString('en-GB');
    }, 1000);
}

function renderSidebar() {
    const container = document.getElementById('gov-list-container');
    const filtered = APP_STATE.governorates.filter(g => g.name.includes(APP_STATE.searchQuery));
    
    container.innerHTML = filtered.map(gov => `
        <div onclick="selectGov('${gov.name}')" class="p-3 border border-slate-100 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-all flex justify-between items-center group ${APP_STATE.selectedGov === gov.name ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20' : ''}">
            <div class="flex items-center gap-3">
                <div class="w-2 h-2 rounded-full bg-${gov.color}-500 shadow-[0_0_8px_rgba(0,0,0,0.1)]"></div>
                <div>
                    <h4 class="font-bold text-slate-900 dark:text-slate-100 text-xs">${gov.name}</h4>
                    <p class="text-[9px] text-slate-600 dark:text-slate-400">إنجاز: ${gov.efficiency}%</p>
                </div>
            </div>
            <span class="text-[9px] font-black text-${gov.color}-600 bg-${gov.color}-50 dark:bg-${gov.color}-900/20 px-2 py-0.5 rounded-full">${gov.status}</span>
        </div>
    `).join('');
}

function renderKPIs() {
    const grid = document.getElementById('kpi-grid');
    grid.innerHTML = APP_STATE.kpis.map(kpi => `
        <div class="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border-b-4 border-${kpi.color}-500 hover:shadow-md transition cursor-default">
            <p class="text-slate-500 dark:text-slate-400 text-[10px] font-bold mb-1 uppercase tracking-tighter">${kpi.label}</p>
            <h3 class="text-2xl font-black text-slate-800 dark:text-white">${kpi.value}</h3>
            <p class="text-[9px] text-${kpi.color}-600 dark:text-${kpi.color}-400 font-bold mt-1">${kpi.sub}</p>
        </div>
    `).join('');
}

function renderHospitals() {
    const tableBody = document.getElementById('hospital-table-body');
    const typeMap = {
        success: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300",
        warning: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300",
        danger: "bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300"
    };

    tableBody.innerHTML = APP_STATE.hospitals.map(h => `
        <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition duration-150">
            <td class="p-4 text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400">${h.id}</td>
            <td class="p-4 font-extrabold text-slate-800 dark:text-slate-100 text-sm">${h.name}</td>
            <td class="p-4 text-[11px] text-slate-500 dark:text-slate-400">${h.depts}</td>
            <td class="p-4">
                <div class="w-32 mx-auto">
                    <div class="flex justify-between items-center mb-1">
                        <span class="text-[9px] font-bold ${h.occupancy > 85 ? 'text-rose-500 dark:text-rose-400' : 'text-slate-500 dark:text-slate-400'}">${h.occupancy}%</span>
                    </div>
                    <div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                        <div class="${h.occupancy > 85 ? 'bg-rose-500 dark:bg-rose-400' : 'bg-emerald-500 dark:bg-emerald-400'} h-full transition-all duration-1000" style="width: ${h.occupancy}%"></div>
                    </div>
                </div>
            </td>
            <td class="p-4 text-center">
                <span class="${typeMap[h.type]} px-3 py-1 rounded-lg text-[10px] font-black">${h.status}</span>
            </td>
            <td class="p-4 text-left">
                <button onclick="openModal('${h.name}')" class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-xs font-bold underline underline-offset-4">معاينة</button>
            </td>
        </tr>
    `).join('');
}

// --- 3. CHARTS LOGIC ---
function initCharts() {
    const ctxLine = document.getElementById('mainTrendChart').getContext('2d');
    new Chart(ctxLine, {
        type: 'line',
        data: {
            labels: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
            datasets: [{
                label: 'معدل الإشغال الجاري %',
                data: [65, 78, 72, 85, 80, 92, 88],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.05)',
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#3b82f6',
                pointBorderWidth: 2,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, max: 100, ticks: { font: { family: 'Cairo' }, color: '#64748b' } },
                x: { ticks: { font: { family: 'Cairo' }, color: '#64748b' } }
            }
        }
    });

    const ctxPie = document.getElementById('distributionChart').getContext('2d');
    new Chart(ctxPie, {
        type: 'doughnut',
        data: {
            labels: ['حالات مستقرة', 'عناية مركزة', 'طوارئ'],
            datasets: [{
                data: [60, 25, 15],
                backgroundColor: ['#10b981', '#f59e0b', '#f43f5e'],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            cutout: '75%',
            plugins: { 
                legend: { 
                    position: 'bottom', 
                    labels: { 
                        font: { family: 'Cairo', weight: 'bold' },
                        color: '#64748b'
                    } 
                }
            }
        }
    });
}

// --- 4. INTERACTION HANDLERS ---
function selectGov(name) {
    APP_STATE.selectedGov = name;
    document.getElementById('view-indicator').innerText = name;
    renderSidebar();
    const body = document.getElementById('hospital-table-body');
    body.style.opacity = '0.4';
    setTimeout(() => {
        body.style.opacity = '1';
        renderHospitals();
    }, 300);
}

function setupEventListeners() {
    document.getElementById('sidebar-search').addEventListener('input', (e) => {
        APP_STATE.searchQuery = e.target.value;
        renderSidebar();
    });

    document.getElementById('theme-toggle').addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
        APP_STATE.isDark = !APP_STATE.isDark;
        localStorage.setItem('darkMode', APP_STATE.isDark);
    });

    // Logo upload handler
    const logoUpload = document.getElementById('logo-upload');
    if (logoUpload) {
        logoUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    document.getElementById('header-logo').src = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }
}

function logout() {
    if (confirm('هل أنت متأكد من رغبتك في تسجيل الخروج؟')) {
        localStorage.removeItem('user');
        localStorage.removeItem('darkMode');
        window.location.href = '../index.html';
    }
}

function refreshData() {
    const btn = event.target;
    btn.innerHTML = "جاري التحديث...";
    setTimeout(() => {
        btn.innerHTML = "🔄 تحديث فوري";
        renderHospitals();
        renderKPIs();
    }, 800);
}

function openModal(name) {
    const modal = document.getElementById('info-modal');
    const content = document.getElementById('modal-content');
    document.getElementById('modal-title').innerText = name;
    modal.classList.remove('hidden');
    setTimeout(() => {
        content.classList.remove('scale-95', 'opacity-0');
    }, 10);
}

function closeModal() {
    const modal = document.getElementById('info-modal');
    const content = document.getElementById('modal-content');
    content.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

// Initialize Application
window.onload = init;