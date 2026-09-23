import { useEffect, useState } from 'react'
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Network,
  Shield,
  ShieldAlert,
  Wifi,
} from 'lucide-react'
import './App.css'
function App() {
    const [devices, setDevices] = useState([])

  useEffect(() => {
    fetch('http://127.0.0.1:8000/devices')
      .then((response) => response.json())
      .then((data) => {
      console.log('Devices from backend:', data)
      setDevices(data)
})
      .catch((error) => console.error('Failed to load devices:', error))
  }, [])
  return (
    <div className="dashboard">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <Shield size={24} />
          </div>
          <div>
            <h1>GUARDIAN-X</h1>
            <span>AI-Powered IoT Security Platform</span>
          </div>
        </div>

        <div className="system-status">
          <span className="status-dot online" />
          <span>System Operational</span>
        </div>
      </header>

      <main className="main-content">
        <section className="page-heading">
          <div>
            <p className="eyebrow">SECURITY COMMAND CENTER</p>
            <h2>Network Overview</h2>
            <p className="subtitle">
              Real-time IoT device monitoring, threat detection and autonomous response.
            </p>
          </div>

          <div className="monitoring-badge">
            <Activity size={17} />
            Monitoring Active
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue">
              <Cpu size={21} />
            </div>
            <div>
              <span>Registered Devices</span>
              <strong>3</strong>
              <small>IoT devices</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <Wifi size={21} />
            </div>
            <div>
              <span>Online Devices</span>
              <strong>3</strong>
              <small>Currently connected</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">
              <Network size={21} />
            </div>
            <div>
              <span>Network Activity</span>
              <strong>Active</strong>
              <small>Traffic observation running</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <ShieldAlert size={21} />
            </div>
            <div>
              <span>Threat Status</span>
              <strong>Normal</strong>
              <small>No active threats</small>
            </div>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel devices-panel">
            <div className="panel-header">
              <div>
                <h3>IoT Devices</h3>
                <p>Registered devices and current security state</p>
              </div>
              <Cpu size={20} />
            </div>

            <div className="device-list">
  {devices.map((device) => (
    <div className="device-row" key={device.device_id}>
      <div className="device-info">
        <div className="device-avatar">
          <Cpu size={18} />
        </div>
        <div>
          <strong>{device.device_id}</strong>
          <span>{device.ip_address}</span>
        </div>
      </div>

      <div className="device-state">
        <span
          className={`status-dot ${
            device.status === 'online' ? 'online' : 'offline'
          }`}
        />
        {device.status}
      </div>
    </div>
  ))}
</div>
</div>
          <div className="panel detection-panel">
            <div className="panel-header">
              <div>
                <h3>AI Detection</h3>
                <p>GraphSAGE threat analysis</p>
              </div>
              <ShieldAlert size={20} />
            </div>

            <div className="detection-state">
              <div className="check-icon">
                <CheckCircle2 size={34} />
              </div>
              <h4>Network Normal</h4>
              <p>No suspicious device behavior detected.</p>
            </div>

            <div className="risk-row">
              <span>Current Risk Score</span>
              <strong>0.008</strong>
            </div>

            <div className="risk-bar">
              <div className="risk-fill" />
            </div>
          </div>
        </section>

        <section className="panel response-panel">
          <div className="panel-header">
            <div>
              <h3>Autonomous Response</h3>
              <p>Isolation and recovery activity</p>
            </div>
            <AlertTriangle size={20} />
          </div>

          <div className="response-content">
            <div className="response-status">
              <CheckCircle2 size={22} />
              <div>
                <strong>No active isolation</strong>
                <span>All monitored devices are currently online.</span>
              </div>
            </div>

            <div className="pipeline">
              <span>Detection</span>
              <span>→</span>
              <span>Risk Assessment</span>
              <span>→</span>
              <span>Isolation</span>
              <span>→</span>
              <span>Recovery</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App