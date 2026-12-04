/**
 * Nexus Dash - Chart Engine (Chart.js)
 * Purpose: Initializes all analytical visualizations for the Dashboard and Analytics views.
 */

let activityChartInstance = null;
let statusDonutChartInstance = null;
let analyticsInstances = {};

function getChartThemeColors() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    return {
        isDark,
        text: isDark ? "#cbd5e1" : "#334155",
        mutedText: isDark ? "#94a3b8" : "#475569",
        grid: isDark ? "#1e293b" : "#e2e8f0",
        surface: isDark ? "#131c2e" : "#ffffff",
        secondaryLine: isDark ? "#94a3b8" : "#64748b",
        tooltipBg: isDark ? "#020617" : "#0f172a"
    };
}

// Configure global Chart.js defaults for crisp typography
if (window.Chart) {
    const colors = getChartThemeColors();
    Chart.defaults.color = colors.text;
    Chart.defaults.font.family = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.borderColor = colors.grid;
    Chart.defaults.animation = { duration: 280 };
}

function refreshChartsTheme() {
    if (!window.Chart) return;
    const colors = getChartThemeColors();
    Chart.defaults.color = colors.text;
    Chart.defaults.borderColor = colors.grid;

    if (activityChartInstance) {
        const dsSecondary = activityChartInstance.data.datasets[1];
        if (dsSecondary) dsSecondary.borderColor = colors.secondaryLine;
        const dsPrimary = activityChartInstance.data.datasets[0];
        if (dsPrimary) dsPrimary.pointBackgroundColor = colors.surface;
        activityChartInstance.options.plugins.legend.labels.color = colors.text;
        activityChartInstance.options.plugins.tooltip.backgroundColor = colors.tooltipBg;
        activityChartInstance.options.scales.x.ticks.color = colors.mutedText;
        activityChartInstance.options.scales.y.ticks.color = colors.mutedText;
        activityChartInstance.options.scales.y.grid.color = colors.grid;
        activityChartInstance.update();
    }

    if (statusDonutChartInstance) {
        statusDonutChartInstance.data.datasets[0].borderColor = colors.surface;
        statusDonutChartInstance.options.plugins.tooltip.backgroundColor = colors.tooltipBg;
        statusDonutChartInstance.update();
    }

    Object.values(analyticsInstances).forEach(chart => {
        if (!chart) return;
        if (chart.options.plugins?.legend?.labels) {
            chart.options.plugins.legend.labels.color = colors.text;
        }
        if (chart.options.plugins?.tooltip) {
            chart.options.plugins.tooltip.backgroundColor = colors.tooltipBg;
        }
        if (chart.config.type === "pie" || chart.config.type === "doughnut") {
            chart.data.datasets.forEach(ds => { ds.borderColor = colors.surface; });
        }
        if (chart.options.scales) {
            Object.values(chart.options.scales).forEach(scale => {
                if (scale.ticks) scale.ticks.color = colors.mutedText;
                if (scale.grid) scale.grid.color = colors.grid;
            });
        }
        chart.update();
    });
}

function initCharts() {
    initActivityLineChart("7d");
    initStatusDonutChart();
}

function initActivityLineChart(initialRange = "7d") {
    const canvas = document.getElementById("activity-line-chart");
    if (!canvas || !window.Chart) return;

    const colors = getChartThemeColors();
    const dataConfig = ChartDataSets.activity[initialRange] || ChartDataSets.activity["7d"];
    const ctx = canvas.getContext("2d");

    const primaryGradient = ctx.createLinearGradient(0, 0, 0, 300);
    primaryGradient.addColorStop(0, "rgba(16, 185, 129, 0.22)");
    primaryGradient.addColorStop(1, "rgba(16, 185, 129, 0.0)");

    if (activityChartInstance) {
        activityChartInstance.destroy();
    }

    activityChartInstance = new Chart(canvas, {
        type: "line",
        data: {
            labels: dataConfig.labels,
            datasets: [
                {
                    label: "Current Period",
                    data: dataConfig.primarySeries,
                    borderColor: "#10b981",
                    backgroundColor: primaryGradient,
                    borderWidth: 2.5,
                    fill: true,
                    tension: 0.35,
                    pointBackgroundColor: colors.surface,
                    pointBorderColor: "#10b981",
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                },
                {
                    label: "Previous Period",
                    data: dataConfig.secondarySeries,
                    borderColor: colors.secondaryLine,
                    borderWidth: 1.8,
                    borderDash: [4, 4],
                    fill: false,
                    tension: 0.35,
                    pointRadius: 0,
                    pointHoverRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: "top",
                    align: "end",
                    labels: {
                        boxWidth: 12,
                        boxHeight: 12,
                        usePointStyle: true,
                        color: colors.text,
                        font: { weight: "600", size: 12 }
                    }
                },
                tooltip: {
                    backgroundColor: colors.tooltipBg,
                    padding: 10,
                    cornerRadius: 8
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: colors.mutedText, font: { weight: "500", size: 12 } }
                },
                y: {
                    border: { dash: [3, 3] },
                    grid: { color: colors.grid },
                    ticks: {
                        color: colors.mutedText,
                        font: { weight: "500", size: 12 },
                        callback: function (val) {
                            return val >= 1000 ? (val / 1000) + "k" : val;
                        }
                    }
                }
            }
        }
    });
}

function updateActivityChart(rangeKey) {
    if (!activityChartInstance) return;
    const dataConfig = ChartDataSets.activity[rangeKey];
    if (!dataConfig) return;

    activityChartInstance.data.labels = dataConfig.labels;
    activityChartInstance.data.datasets[0].data = dataConfig.primarySeries;
    activityChartInstance.data.datasets[1].data = dataConfig.secondarySeries;
    activityChartInstance.update();
}

function initStatusDonutChart() {
    const canvas = document.getElementById("status-donut-chart");
    if (!canvas || !window.Chart) return;

    const colors = getChartThemeColors();
    const dataset = ChartDataSets.statusBreakdown;

    if (statusDonutChartInstance) {
        statusDonutChartInstance.destroy();
    }

    statusDonutChartInstance = new Chart(canvas, {
        type: "doughnut",
        data: {
            labels: dataset.labels,
            datasets: [
                {
                    data: dataset.values,
                    backgroundColor: dataset.colors,
                    borderWidth: 2.5,
                    borderColor: colors.surface,
                    hoverOffset: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "74%",
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: colors.tooltipBg,
                    padding: 10,
                    cornerRadius: 8,
                    callbacks: {
                        label: function (context) {
                            return ` ${context.label}: ${context.raw}%`;
                        }
                    }
                }
            }
        }
    });
}

/**
 * Initializes the 4 dedicated charts for analytics.html:
 * 1. Line: Traffic trend
 * 2. Bar: Revenue by acquisition channel
 * 3. Pie: Device session breakdown
 * 4. Horizontal Bar: Regional distribution
 */
function initAnalyticsCharts(periodKey = "this-year") {
    if (!window.Chart) return;
    const colors = getChartThemeColors();
    const aData = (ChartDataSets.analyticsPeriods && ChartDataSets.analyticsPeriods[periodKey])
        ? ChartDataSets.analyticsPeriods[periodKey]
        : ChartDataSets.analytics;

    // Destroy prior chart instances cleanly before re-rendering
    Object.keys(analyticsInstances).forEach(key => {
        if (analyticsInstances[key] && typeof analyticsInstances[key].destroy === "function") {
            analyticsInstances[key].destroy();
        }
    });
    analyticsInstances = {};

    const sharedScales = {
        x: {
            grid: { display: false },
            ticks: { color: colors.mutedText, font: { weight: "500", size: 12 } }
        },
        y: {
            grid: { color: colors.grid },
            ticks: { color: colors.mutedText, font: { weight: "500", size: 12 } }
        }
    };

    // 1. Traffic Trend Line Chart
    const trafficCanvas = document.getElementById("chart-traffic-trend");
    if (trafficCanvas) {
        analyticsInstances.traffic = new Chart(trafficCanvas, {
            type: "line",
            data: {
                labels: aData.trafficTrend.labels,
                datasets: [
                    {
                        label: "Organic Search",
                        data: aData.trafficTrend.organic,
                        borderColor: "#10b981",
                        backgroundColor: "rgba(16, 185, 129, 0.12)",
                        borderWidth: 2.5,
                        fill: true,
                        tension: 0.35
                    },
                    {
                        label: "Referral / Direct",
                        data: aData.trafficTrend.referral,
                        borderColor: "#3b82f6",
                        borderWidth: 2,
                        borderDash: [4, 4],
                        fill: false,
                        tension: 0.35
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: "top",
                        align: "end",
                        labels: { color: colors.text, font: { weight: "600", size: 12 } }
                    },
                    tooltip: { backgroundColor: colors.tooltipBg, padding: 10, cornerRadius: 8 }
                },
                scales: sharedScales
            }
        });
    }

    // 2. Revenue by Channel Vertical Bar
    const channelCanvas = document.getElementById("chart-revenue-channel");
    if (channelCanvas) {
        analyticsInstances.channel = new Chart(channelCanvas, {
            type: "bar",
            data: {
                labels: aData.revenueByChannel.labels,
                datasets: [{
                    label: "Gross Revenue (₹ INR)",
                    data: aData.revenueByChannel.values,
                    backgroundColor: ["#10b981", "#3b82f6", "#6366f1", "#f59e0b", "#ec4899"],
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { backgroundColor: colors.tooltipBg, padding: 10, cornerRadius: 8 }
                },
                scales: sharedScales
            }
        });
    }

    // 3. Device Breakdown Pie Chart
    const deviceCanvas = document.getElementById("chart-device-breakdown");
    if (deviceCanvas) {
        analyticsInstances.device = new Chart(deviceCanvas, {
            type: "pie",
            data: {
                labels: aData.deviceBreakdown.labels,
                datasets: [{
                    data: aData.deviceBreakdown.values,
                    backgroundColor: aData.deviceBreakdown.colors,
                    borderWidth: 2,
                    borderColor: colors.surface
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: "bottom",
                        labels: { color: colors.text, font: { weight: "600", size: 12 }, padding: 14 }
                    },
                    tooltip: { backgroundColor: colors.tooltipBg, padding: 10, cornerRadius: 8 }
                }
            }
        });
    }

    // 4. Regional Distribution Horizontal Bar Chart
    const regionalCanvas = document.getElementById("chart-regional-distribution");
    if (regionalCanvas) {
        analyticsInstances.regional = new Chart(regionalCanvas, {
            type: "bar",
            data: {
                labels: aData.regionalDistribution.labels,
                datasets: [{
                    label: "Market Share (%)",
                    data: aData.regionalDistribution.values,
                    backgroundColor: "#3b82f6",
                    borderRadius: 4
                }]
            },
            options: {
                indexAxis: "y",
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { backgroundColor: colors.tooltipBg, padding: 10, cornerRadius: 8 }
                },
                scales: {
                    x: {
                        grid: { color: colors.grid },
                        ticks: { color: colors.mutedText, font: { weight: "500", size: 12 } }
                    },
                    y: {
                        grid: { display: false },
                        ticks: { color: colors.mutedText, font: { weight: "500", size: 12 } }
                    }
                }
            }
        });
    }
}

function updateAnalyticsPeriod(periodKey) {
    initAnalyticsCharts(periodKey);
}
