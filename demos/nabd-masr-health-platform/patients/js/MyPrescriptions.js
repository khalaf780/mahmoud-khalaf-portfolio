/**
 * ملف MyPrescriptions.js
 * يعرض قائمة الروشتات مع: البحث، التصفية، الـ Pagination، الطباعة، وكود QR
 */

const mockPrescriptions = [
    {
        id: 'RX-8839201',
        doctor: 'د. هدى عبد الله',
        date: '10 أكتوبر 2026',
        status: 'غير مصروفة',
        medications: [
            { name: 'Panadol Advance 500mg', dosage: 'قرص كل 8 ساعات' },
            { name: 'Antinal Capsules', dosage: 'قرص كل 12 ساعة' }
        ]
    },
    {
        id: 'RX-5541092',
        doctor: 'د. خالد سليم',
        date: '05 سبتمبر 2026',
        status: 'تم الصرف',
        medications: [
            { name: 'Augmentin 1g', dosage: 'قرص كل 12 ساعة لمدة 5 أيام' }
        ]
    },
    {
        id: 'RX-9923847',
        doctor: 'د. فاطمة أحمد',
        date: '20 نوفمبر 2025',
        status: 'غير مصروفة',
        medications: [
            { name: 'Aspirin 100mg', dosage: 'قرص واحد يومياً' },
            { name: 'Metformin 500mg', dosage: 'قرص مع الطعام مرتين يومياً' }
        ]
    },
    {
        id: 'RX-7712654',
        doctor: 'د. عمرو علي',
        date: '15 أغسطس 2025',
        status: 'تم الصرف',
        medications: [
            { name: 'Vitamin C 1000mg', dosage: 'قرص واحد يومياً' }
        ]
    }
];

const ITEMS_PER_PAGE = 2;
let currentPage = 1;
let filteredPrescriptions = [...mockPrescriptions];

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const statusFilter = document.getElementById('statusFilter');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // البحث والتصفية
    searchInput.addEventListener('input', handleSearch);
    statusFilter.addEventListener('change', handleFilter);

    // التنقل بين الصفحات
    prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
    nextBtn.addEventListener('click', () => goToPage(currentPage + 1));

    // تحميل البيانات الأولى
    render();
});

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    const status = document.getElementById('statusFilter').value;
    
    filteredPrescriptions = mockPrescriptions.filter(rx => {
        const matchesQuery = rx.id.toLowerCase().includes(query) || 
                            rx.doctor.toLowerCase().includes(query);
        const matchesStatus = !status || rx.status === status;
        return matchesQuery && matchesStatus;
    });
    
    currentPage = 1;
    updateSearchStats();
    render();
}

function handleFilter(e) {
    const status = e.target.value;
    const query = document.getElementById('searchInput').value.toLowerCase();
    
    filteredPrescriptions = mockPrescriptions.filter(rx => {
        const matchesQuery = rx.id.toLowerCase().includes(query) || 
                            rx.doctor.toLowerCase().includes(query);
        const matchesStatus = !status || rx.status === status;
        return matchesQuery && matchesStatus;
    });
    
    currentPage = 1;
    updateSearchStats();
    render();
}

function updateSearchStats() {
    const statsDiv = document.getElementById('searchStats');
    const total = filteredPrescriptions.length;
    const query = document.getElementById('searchInput').value;
    const status = document.getElementById('statusFilter').value;
    
    let statsText = `عدد النتائج: ${total}`;
    if (query) statsText += ` · البحث: "${query}"`;
    if (status) statsText += ` · الحالة: ${status}`;
    
    statsDiv.textContent = statsText;
}

function goToPage(pageNum) {
    const maxPages = Math.ceil(filteredPrescriptions.length / ITEMS_PER_PAGE);
    if (pageNum >= 1 && pageNum <= maxPages) {
        currentPage = pageNum;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function render() {
    const list = document.getElementById('prescriptions-list');
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    const paginatedData = filteredPrescriptions.slice(start, end);

    if (paginatedData.length === 0) {
        list.innerHTML = '<div class="bg-blue-50 text-blue-800 p-6 rounded-xl text-center border border-blue-200">لا توجد روشتات تطابق البحث</div>';
    } else {
        list.innerHTML = paginatedData.map(rx => renderPrescription(rx)).join('');
    }

    updatePagination();
}

function renderPrescription(rx) {
    const isDispensed = rx.status === 'تم الصرف';
    const statusBadge = isDispensed 
        ? '<span class="bg-slate-100 text-slate-500 px-3 py-1 rounded-full text-xs font-bold border border-slate-200">صُرفت</span>'
        : '<span class="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200 animate-pulse">صالحة للصرف</span>';

    const medsHtml = rx.medications.map(med => `
        <li class="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
            <span class="font-bold text-slate-700 font-mono" dir="ltr">${med.name}</span>
            <span class="text-sm text-slate-500">${med.dosage}</span>
        </li>
    `).join('');

    return `
        <div class="bg-white rounded-3xl shadow-sm border ${isDispensed ? 'border-slate-200 opacity-75' : 'border-emerald-200'} p-6 hover:shadow-md transition">
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-100 pb-4 mb-4 gap-3">
                <div class="flex-1">
                    <h3 class="text-lg font-bold text-slate-800">وصفة من: ${rx.doctor}</h3>
                    <p class="text-sm text-slate-500">تاريخ الإصدار: ${rx.date} | كود: <span class="font-mono text-xs bg-slate-100 px-2 py-1 rounded">${rx.id}</span></p>
                </div>
                <div class="flex gap-2">${statusBadge}</div>
            </div>
            <ul class="mb-4">${medsHtml}</ul>
            
            <div class="flex flex-col sm:flex-row gap-3">
                ${!isDispensed ? `
                <div class="flex-1 bg-blue-50 text-blue-800 p-3 rounded-lg text-sm flex items-center gap-2">
                    <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    أخبر الصيدلي برقمك القومي لصرف هذه الروشتة إلكترونياً.
                </div>
                ` : ''}
                <button onclick="showQRCode('${rx.id}')" class="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-3 rounded-lg transition flex items-center justify-center gap-2 shrink-0">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                    عرض QR
                </button>
            </div>
        </div>
    `;
}

function updatePagination() {
    const maxPages = Math.ceil(filteredPrescriptions.length / ITEMS_PER_PAGE);
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pageNumbers = document.getElementById('pageNumbers');

    // تحديث الأزرار
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === maxPages;

    // عرض أرقام الصفحات
    pageNumbers.innerHTML = '';
    for (let i = 1; i <= maxPages; i++) {
        const btn = document.createElement('button');
        btn.className = `px-3 py-2 rounded-lg font-bold transition ${
            i === currentPage 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
        }`;
        btn.textContent = i;
        btn.onclick = () => goToPage(i);
        pageNumbers.appendChild(btn);
    }

    // إخفاء pagination إذا كانت الصفحة واحدة فقط
    document.querySelector('.pagination-container').style.display = 
        maxPages <= 1 ? 'none' : 'flex';
}

function showQRCode(rxId) {
    const modal = document.getElementById('qrModal');
    const container = document.getElementById('qrCodeContainer');
    const rxIdElement = document.getElementById('qrRxId');

    // مسح QR القديم
    container.innerHTML = '';
    
    // إنشاء QR code جديد
    new QRCode(container, {
        text: rxId,
        width: 200,
        height: 200,
        colorDark: '#1e40af',
        colorLight: '#ffffff'
    });

    rxIdElement.textContent = `رقم الروشتة: ${rxId}`;
    modal.classList.remove('hidden');
}

// دالة تصدير المحتوى إلى PDF
function exportToPDF() {
    const content = document.querySelector('main');
    const button = document.querySelector('button[onclick="exportToPDF()"]');
    
    // تعطيل الزر أثناء المعالجة
    button.disabled = true;
    const oldText = button.innerHTML;
    button.innerHTML = '<svg class="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg> جاري التحميل...';
    
    const opt = {
        margin: 10,
        filename: `الروشتات_${new Date().toLocaleDateString('ar-EG')}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    };
    
    html2pdf().set(opt).from(content).save().then(() => {
        button.disabled = false;
        button.innerHTML = oldText;
    });
}