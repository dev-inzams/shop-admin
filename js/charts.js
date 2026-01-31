// Chart.js configurations for Dashboard

document.addEventListener('DOMContentLoaded', function() {
    initSalesChart();
    initOrderStatusChart();
});

// Sales Overview Chart
function initSalesChart() {
    const ctx = document.getElementById('salesChart');
    if (!ctx) return;
    
    // Set explicit height on canvas container
    ctx.style.height = '300px';
    
    const salesChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Sales 2024',
                data: [65000, 72000, 68000, 85000, 92000, 88000, 95000, 102000, 98000, 110000, 115000, 124592],
                borderColor: '#4f46e5',
                backgroundColor: 'rgba(79, 70, 229, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#4f46e5',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }, {
                label: 'Sales 2023',
                data: [55000, 58000, 62000, 68000, 72000, 75000, 78000, 82000, 80000, 85000, 90000, 95000],
                borderColor: '#94a3b8',
                backgroundColor: 'transparent',
                borderWidth: 2,
                borderDash: [5, 5],
                fill: false,
                tension: 0.4,
                pointBackgroundColor: '#94a3b8',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 3,
                pointHoverRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    align: 'end',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#e2e8f0',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            if (context.parsed.y !== null) {
                                label += new Intl.NumberFormat('en-US', {
                                    style: 'currency',
                                    currency: 'USD'
                                }).format(context.parsed.y);
                            }
                            return label;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#64748b',
                        font: {
                            size: 11
                        }
                    }
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        color: '#e2e8f0',
                        borderDash: [2, 2]
                    },
                    ticks: {
                        color: '#64748b',
                        font: {
                            size: 11
                        },
                        callback: function(value) {
                            return '$' + (value / 1000) + 'k';
                        }
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
    
    // Update chart on filter change
    const chartFilter = document.querySelector('.chart-filter');
    if (chartFilter) {
        chartFilter.addEventListener('change', function() {
            // In a real application, you would fetch new data based on the filter
            updateChartData(salesChart, this.value);
        });
    }
}

// Order Status Chart
function initOrderStatusChart() {
    const ctx = document.getElementById('orderStatusChart');
    if (!ctx) return;
    
    // Set explicit height on canvas container
    ctx.style.height = '250px';
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Completed', 'Pending', 'Processing', 'Cancelled'],
            datasets: [{
                data: [1156, 187, 142, 86],
                backgroundColor: [
                    '#10b981',  // Success - Completed
                    '#f59e0b',  // Warning - Pending
                    '#3b82f6',  // Info - Processing
                    '#ef4444'   // Danger - Cancelled
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 11
                        }
                    }
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#e2e8f0',
                    borderWidth: 1,
                    padding: 12,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// Update chart data based on filter
function updateChartData(chart, filter) {
    // Simulated data updates based on filter
    const dataSets = {
        'This Year': {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            data2024: [65000, 72000, 68000, 85000, 92000, 88000, 95000, 102000, 98000, 110000, 115000, 124592],
            data2023: [55000, 58000, 62000, 68000, 72000, 75000, 78000, 82000, 80000, 85000, 90000, 95000]
        },
        'This Month': {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            data2024: [28000, 32000, 29000, 35648],
            data2023: [24000, 26000, 28000, 30000]
        },
        'This Week': {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            data2024: [8500, 9200, 8800, 9500, 10200, 12000, 11500],
            data2023: [7200, 7800, 7500, 8200, 8800, 9500, 9000]
        }
    };
    
    const newData = dataSets[filter] || dataSets['This Year'];
    
    chart.data.labels = newData.labels;
    chart.data.datasets[0].data = newData.data2024;
    chart.data.datasets[1].data = newData.data2023;
    chart.update();
}

// Create mini chart for stats cards (optional enhancement)
function createMiniChart(containerId, data, color) {
    const ctx = document.getElementById(containerId);
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['1', '2', '3', '4', '5', '6', '7'],
            datasets: [{
                data: data,
                borderColor: color,
                backgroundColor: color + '20',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    enabled: false
                }
            },
            scales: {
                x: {
                    display: false
                },
                y: {
                    display: false
                }
            }
        }
    });
}

// Revenue by Category Chart (for potential use)
function createRevenueByCategoryChart() {
    const ctx = document.getElementById('revenueByCategoryChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Beauty'],
            datasets: [{
                label: 'Revenue',
                data: [45000, 32000, 28000, 22000, 18000, 15000],
                backgroundColor: [
                    '#4f46e5',
                    '#10b981',
                    '#f59e0b',
                    '#ef4444',
                    '#8b5cf6',
                    '#ec4899'
                ],
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + (value / 1000) + 'k';
                        }
                    }
                }
            }
        }
    });
}

// Customer Growth Chart (for potential use)
function createCustomerGrowthChart() {
    const ctx = document.getElementById('customerGrowthChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'New Customers',
                data: [320, 380, 420, 390, 450, 480],
                backgroundColor: '#4f46e5',
                borderRadius: 4
            }, {
                label: 'Returning Customers',
                data: [580, 620, 650, 680, 720, 750],
                backgroundColor: '#10b981',
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    stacked: true,
                    grid: {
                        display: false
                    }
                },
                y: {
                    stacked: true,
                    beginAtZero: true
                }
            }
        }
    });
}

// Export functions for global access
window.createMiniChart = createMiniChart;
window.createRevenueByCategoryChart = createRevenueByCategoryChart;
window.createCustomerGrowthChart = createCustomerGrowthChart;