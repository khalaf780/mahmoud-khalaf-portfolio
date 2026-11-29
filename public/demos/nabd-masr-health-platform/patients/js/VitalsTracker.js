/**
 * ملف VitalsTracker.js
 * يستخدم Chart.js لرسم المخططات البيانية للقياسات الحيوية
 */

// بيانات وهمية لآخر 7 أيام
const days = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
const sugarData = [110, 115, 105, 130, 125, 118, 112];
const systolicData = [120, 125, 118, 130, 122, 120, 115]; // العالي
const diastolicData = [80, 85, 78, 88, 80, 82, 75]; // الواطي

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. رسم مخطط السكر (Line Chart)
    const ctxSugar = document.getElementById('sugarChart').getContext('2d');
    const sugarChart = new Chart(ctxSugar, {
        type: 'line',
        data: {
            labels: days,
            datasets: [{
                label: 'مستوى السكر (mg/dL)',
                data: sugarData,
                borderColor: '#3b82f6', // blue-500
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderWidth: 3,
                tension: 0.4, // لجعل الخط منحني بنعومة
                fill: true,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#3b82f6',
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: false, suggestedMin: 80, suggestedMax: 160 } }
        }
    });

    // 2. رسم مخطط الضغط (Bar Chart - مكدس أو مزدوج)
    const ctxPressure = document.getElementById('pressureChart').getContext('2d');
    const pressureChart = new Chart(ctxPressure, {
        type: 'bar',
        data: {
            labels: days,
            datasets: [
                {
                    label: 'الانقباضي (العالي)',
                    data: systolicData,
                    backgroundColor: '#f43f5e', // rose-500
                    borderRadius: 4
                },
                {
                    label: 'الانبساطي (الواطي)',
                    data: diastolicData,
                    backgroundColor: '#fbbf24', // amber-400
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } },
            scales: { y: { beginAtZero: false, suggestedMin: 50, suggestedMax: 150 } }
        }
    });

    // 3. معالجة إضافة قراءة جديدة (وهمية للتجربة)
    document.getElementById('vitalForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (typeof showSystemMessage === 'function') {
            showSystemMessage('تم الحفظ', 'تم حفظ القراءة الجديدة بنجاح وتم تحديث المخطط البياني.', null);
        } else {
            alert('تم الحفظ');
        }
        
        document.getElementById('vitalForm').reset();
        document.getElementById('add-vital-form').classList.add('hidden');
    });

});