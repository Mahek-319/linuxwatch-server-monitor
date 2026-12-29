const labels = [];
const cpuData = [];
const ramData = [];

const gaugeCharts = {};

function showSection(sectionId, button) {
    document.querySelectorAll(".page-section").forEach(section => {
        section.style.display = "none";
    });

    document.getElementById(sectionId).style.display = "block";

    document.querySelectorAll(".menu").forEach(menu => {
        menu.classList.remove("active");
    });

    button.classList.add("active");

    setTimeout(() => {
        if (sectionId === "overview") {
            overviewChart.resize();
            Object.values(gaugeCharts).forEach(chart => chart.resize());
        }

        if (sectionId === "performance") {
            performanceChart.resize();
            diskChart.resize();
        }

        if (sectionId === "health") {
            healthChart.resize();
        }
    }, 100);
}

/* Circular Gauge */
function createGauge(canvasId, color) {
    return new Chart(document.getElementById(canvasId), {
        type: "doughnut",
        data: {
            datasets: [{
                data: [0, 100],
                backgroundColor: [color, "#E6EFEB"],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "78%",
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false }
            }
        }
    });
}

gaugeCharts.cpu = createGauge("cpuGauge", "#15966B");
gaugeCharts.ram = createGauge("ramGauge", "#20B8A5");
gaugeCharts.disk = createGauge("diskGauge", "#8AAB65");

/* Overview Performance Chart */
const overviewChart = new Chart(
    document.getElementById("overviewChart"),
    {
        type: "line",
        data: {
            labels: labels,
            datasets: [
                {
                    label: "CPU Usage",
                    data: cpuData,
                    borderColor: "#15966B",
                    backgroundColor: "rgba(21,150,107,0.12)",
                    fill: true,
                    tension: 0.4
                },
                {
                    label: "RAM Usage",
                    data: ramData,
                    borderColor: "#20B8A5",
                    backgroundColor: "rgba(32,184,165,0.08)",
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    min: 0,
                    max: 100,
                    ticks: { callback: value => value + "%" }
                }
            }
        }
    }
);

/* Performance Page - CPU and RAM */
const performanceChart = new Chart(
    document.getElementById("performanceChart"),
    {
        type: "line",
        data: {
            labels: [],
            datasets: [
                {
                    label: "CPU Usage",
                    data: [],
                    borderColor: "#15966B",
                    backgroundColor: "rgba(21,150,107,0.12)",
                    fill: true,
                    tension: 0.4
                },
                {
                    label: "RAM Usage",
                    data: [],
                    borderColor: "#20B8A5",
                    backgroundColor: "rgba(32,184,165,0.08)",
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { min: 0, max: 100 }
            }
        }
    }
);

/* Disk Chart */
const diskChart = new Chart(
    document.getElementById("diskChart"),
    {
        type: "doughnut",
        data: {
            labels: ["Used", "Available"],
            datasets: [{
                data: [0, 100],
                backgroundColor: ["#15966B", "#DDEAE3"],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "72%"
        }
    }
);

/* System Health Bar Chart */
const healthChart = new Chart(
    document.getElementById("healthChart"),
    {
        type: "bar",
        data: {
            labels: ["CPU", "RAM", "Disk"],
            datasets: [{
                label: "Resource Usage (%)",
                data: [0, 0, 0],
                backgroundColor: ["#15966B", "#20B8A5", "#8AAB65"],
                borderRadius: 8
            }]
        },
        options: {
            indexAxis: "y",
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    min: 0,
                    max: 100,
                    ticks: { callback: value => value + "%" }
                }
            }
        }
    }
);

/* Health Status */
function getHealth(value) {
    if (value >= 85) return "Critical";
    if (value >= 70) return "Warning";
    return "Healthy";
}

function updateHealth(value, healthId, valueId) {
    const health = getHealth(value);

    document.getElementById(healthId).textContent = health;
    document.getElementById(valueId).textContent = value + "% usage";

    return health;
}

/* Update Circular Gauge */
function updateGauge(chart, value, textId) {
    const safeValue = Math.max(0, Math.min(100, value));

    chart.data.datasets[0].data = [
        safeValue,
        100 - safeValue
    ];

    chart.update("none");

    document.getElementById(textId).textContent =
        Math.round(safeValue) + "%";
}

/* Fetch Live Server Metrics */
async function updateMetrics() {
    const status = document.getElementById("status");

    try {
        const response = await fetch("/api/metrics");

        if (!response.ok) {
            throw new Error("API connection failed");
        }

        const data = await response.json();

        const cpu = Number(data.cpu_percent);
        const ram = Number(data.ram_percent);
        const disk = Number(data.disk_percent);

        document.getElementById("cpu").textContent = cpu + "%";
        document.getElementById("ram").textContent = ram + "%";
        document.getElementById("disk").textContent = disk + "%";

        const hours = Math.floor(data.uptime_seconds / 3600);
        const minutes = Math.floor((data.uptime_seconds % 3600) / 60);

        document.getElementById("uptime").textContent =
            `${hours}h ${minutes}m`;

        /* Update Gauges */
        updateGauge(gaugeCharts.cpu, cpu, "cpuGaugeValue");
        updateGauge(gaugeCharts.ram, ram, "ramGaugeValue");
        updateGauge(gaugeCharts.disk, disk, "diskGaugeValue");

        /* Update Health */
        const cpuHealth = updateHealth(
            cpu, "cpuHealth", "cpuHealthValue"
        );

        const ramHealth = updateHealth(
            ram, "ramHealth", "ramHealthValue"
        );

        const diskHealth = updateHealth(
            disk, "diskHealth", "diskHealthValue"
        );

        const overall = [cpuHealth, ramHealth, diskHealth];

        let overallStatus = "Healthy";

        if (overall.includes("Critical")) {
            overallStatus = "Critical";
        } else if (overall.includes("Warning")) {
            overallStatus = "Warning";
        }

        document.getElementById("overallHealth").textContent =
            overallStatus;

        /* Update Overview Graph */
        labels.push(new Date().toLocaleTimeString());
        cpuData.push(cpu);
        ramData.push(ram);

        if (labels.length > 12) {
            labels.shift();
            cpuData.shift();
            ramData.shift();
        }

        overviewChart.update("none");

        /* Update Performance Graph */
        performanceChart.data.labels = [...labels];
        performanceChart.data.datasets[0].data = [...cpuData];
        performanceChart.data.datasets[1].data = [...ramData];
        performanceChart.update("none");

        /* Update Disk Chart */
        diskChart.data.datasets[0].data = [
            disk,
            100 - disk
        ];
        diskChart.update("none");

        /* Update Health Bar Graph */
        healthChart.data.datasets[0].data = [cpu, ram, disk];
        healthChart.update("none");

        status.textContent = "Server Connected";

    } catch (error) {
        console.error("Monitoring error:", error);
        status.textContent = "Server Disconnected";
    }
}

updateMetrics();
setInterval(updateMetrics, 5000);
