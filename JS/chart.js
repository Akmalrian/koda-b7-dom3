const ctx = document.getElementById('myChart').getContext('2d');

const dummyData = {
    harian: {
        labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
        data: [120, 190, 300, 250, 200, 450, 380]
    },
    bulanan: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
        data: [4500, 5200, 3800, 6000, 7200, 5800]
    },
    tahunan: {
        labels: ['2022','2023', '2024', '2025', '2026'],
        data: [21000, 55000, 62000, 78000, 85000]
    }
};

let expenseChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: dummyData.harian.labels,
        datasets: [{
            label: 'Total Pengeluaran',
            data: dummyData.harian.data,
            backgroundColor: '#24fb5d',
            borderRadius: 8
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            y: { grid: { color: '#333333' }, ticks: { color: '#777' } },
            x: { grid: { display: false }, ticks: { color: '#777' } }
        }
    }
});

document.getElementById('expenseFilter').addEventListener('change', function(e) {
    const period = e.target.value;
    expenseChart.data.labels = dummyData[period].labels;
    expenseChart.data.datasets[0].data = dummyData[period].data;
    expenseChart.update();
});