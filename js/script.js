document.addEventListener('DOMContentLoaded', function() {
    // 初始化活动状态图表
    const activityCtx = document.getElementById('activityChart').getContext('2d');
    const activityChart = new Chart(activityCtx, {
        type: 'line',
        data: {
            labels: ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00', '24:00'],
            datasets: [
                {
                    label: '运行中机器人',
                    data: [8, 5, 12, 18, 22, 20, 15, 10, 7],
                    borderColor: '#4361ee',
                    backgroundColor: 'rgba(67, 97, 238, 0.1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true
                },
                {
                    label: '待命机器人',
                    data: [12, 15, 8, 5, 2, 4, 9, 14, 17],
                    borderColor: '#f8961e',
                    backgroundColor: 'rgba(248, 150, 30, 0.1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        drawBorder: false,
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // 初始化机器人类型分布图表
    const typeCtx = document.getElementById('typeChart').getContext('2d');
    const typeChart = new Chart(typeCtx, {
        type: 'doughnut',
        data: {
            labels: ['巡检机器人', '搬运机器人', '清洁机器人', '安防机器人', '配送机器人'],
            datasets: [{
                data: [35, 25, 20, 15, 5],
                backgroundColor: [
                    '#4361ee',
                    '#4cc9f0',
                    '#2ecc71',
                    '#f8961e',

                    '#9b59b6'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.raw || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = Math.round((value / total) * 100);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            },
            cutout: '70%'
        }
    });

    // 全屏按钮功能
    const fullscreenBtn = document.querySelector('.fullscreen-btn');
    fullscreenBtn.addEventListener('click', function() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.error(`全屏错误: ${err.message}`);
            });
            this.innerHTML = '<i class="fas fa-compress"></i>';
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
                this.innerHTML = '<i class="fas fa-expand"></i>';
            }
        }
    });

    // 模拟实时数据更新
    setInterval(() => {
        // 更新活动图表数据
        activityChart.data.datasets.forEach(dataset => {
            dataset.data = dataset.data.map(value => {
                const change = Math.floor(Math.random() * 5) - 2; // -2到2的随机变化
                return Math.max(0, value + change);
            });
        });
        activityChart.update();

        // 更新概览卡片数据
        document.querySelectorAll('.overview-cards .value').forEach(card => {
            const currentValue = parseInt(card.textContent);
            const change = Math.floor(Math.random() * 3) - 1; // -1到1的随机变化
            const newValue = Math.max(0, currentValue + change);
            card.textContent = newValue;
            
            // 更新变化指示器
            const changeElement = card.nextElementSibling;
            if (change > 0) {
                changeElement.className = 'change positive';
                changeElement.innerHTML = `<i class="fas fa-arrow-up"></i> ${Math.random().toFixed(1)}%`;
            } else if (change < 0) {
                changeElement.className = 'change negative';
                changeElement.innerHTML = `<i class="fas fa-arrow-down"></i> ${Math.random().toFixed(1)}%`;
            }
        });

        // 随机更新机器人状态
        const statusElements = document.querySelectorAll('.status');
        statusElements.forEach(element => {
            const random = Math.random();
            if (random > 0.8) {
                element.className = 'status danger';
                element.textContent = '故障';
            } else if (random > 0.5) {
                element.className = 'status warning';
                element.textContent = '待命';
            } else {
                element.className = 'status active';
                element.textContent = '运行中';
            }
        });

        // 随机更新电量
        const batteryLevels = document.querySelectorAll('.battery-level .progress');
        batteryLevels.forEach(level => {
            const currentWidth = parseInt(level.style.width);
            const change = Math.floor(Math.random() * 10) - 5; // -5到5的随机变化
            let newWidth = currentWidth + change;
            newWidth = Math.min(100, Math.max(0, newWidth));
            level.style.width = `${newWidth}%`;
            level.nextElementSibling.textContent = `${newWidth}%`;
            
            // 根据电量改变颜色
            if (newWidth < 20) {
                level.style.backgroundColor = 'var(--danger-color)';
            } else if (newWidth < 50) {
                level.style.backgroundColor = 'var(--warning-color)';
            } else {
                level.style.backgroundColor = 'var(--success-color)';
            }
        });
    }, 5000); // 每5秒更新一次
});
