<div align="center">
  <img src="assets/linuxwatch-banner.png" alt="LinuxWatch dashboard banner" width="100%">
</div>

# LinuxWatch – Linux Server Monitoring Dashboard

**Monitor. Analyze. Improve.**

LinuxWatch is a lightweight Linux server monitoring dashboard built with Python and Flask. It collects system metrics and presents CPU, RAM, disk usage, uptime, and system health in a web interface.

## Features

- **CPU monitoring:** View current processor utilization.
- **RAM monitoring:** Track memory utilization.
- **Disk monitoring:** Check disk-space utilization.
- **System uptime:** See how long the system has been running.
- **System health:** View CPU, RAM, and disk health indicators.
- **Performance charts:** Visualize system metrics with interactive charts.
- **Live updates:** Refresh monitoring data automatically every 5 seconds.

## Technology Stack

- Python
- Flask
- Psutil
- HTML5 and CSS3
- JavaScript
- Chart.js
- Ubuntu Linux
- Git and GitHub

## Project Structure

```text
linuxwatch-server-monitor/
├── backend/
│   ├── app.py
│   ├── monitor.py
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── assets/
│   └── linuxwatch-banner.png
└── .gitignore
```

## Architecture
<img width="2140" height="1152" alt="image" src="https://github.com/user-attachments/assets/40f73be3-d89c-455d-9506-2cb0aac0cce5" />

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Mahek-319/linuxwatch-server-monitor.git
cd linuxwatch-server-monitor
```

### 2. Create and activate a virtual environment

```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r backend/requirements.txt
```

### 4. Start the application

```bash
cd backend
python app.py
```

### 5. Open the dashboard

Visit `http://127.0.0.1:5000` in your browser.

## API Endpoint

| Endpoint | Description |
|---|---|
| `/` | Serves the monitoring dashboard |
| `/api/metrics` | Returns current system metrics as JSON |

## Learning Outcomes

This project provided hands-on practice with:

- Linux system monitoring and resource utilization.
- Collecting system metrics with Psutil.
- Building a backend API using Flask.
- Connecting a frontend dashboard to an API.
- Displaying monitoring data with charts.
- Managing source code with Git and GitHub.

## Future Enhancements

- Configurable alerts for high resource utilization.
- Historical metrics storage and reporting.
- Monitoring multiple Linux servers.
- Exportable monitoring reports.

## Author

**Mahek Gupta**

---

*Built as a hands-on Linux Administration and Server Monitoring project.*
