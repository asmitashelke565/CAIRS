
import { useEffect, useState } from "react";
import {
    MapPin,
    CloudRain,
    Car,
    ShieldAlert,
    Ambulance,
    Hospital,
    Navigation,
    Phone,
    LogOut,
    User,
    Activity,
    Gauge,
    Clock,
    Wifi,
    WifiOff,
} from "lucide-react";

import "../styles/Dashboard.css";

const API_URL = "http://localhost:5000/api/sensors/latest";

function Dashboard() {
    const [user, setUser] = useState({});
    const [sensor, setSensor] = useState(null);
    const [connected, setConnected] = useState(false);
    const [lastChecked, setLastChecked] = useState(null);

    useEffect(() => {
        try {
            const storedUser = localStorage.getItem("cairUser");
            setUser(storedUser ? JSON.parse(storedUser) : {});
        } catch {
            setUser({});
        }
    }, []);

    useEffect(() => {
        let mounted = true;

        const fetchSensor = async () => {
            try {
                const response = await fetch(API_URL);
                if (!response.ok) {
                    throw new Error("Backend request failed");
                }

                const result = await response.json();
                if (!result.success) {
                    throw new Error("Sensor data unavailable");
                }

                if (mounted) {
                    setSensor(result.data || null);
                    setConnected(true);
                    setLastChecked(new Date());
                }
            } catch (error) {
                if (mounted) setConnected(false);
                console.error("Sensor API error:", error);
            }
        };

        fetchSensor();
        const timer = setInterval(fetchSensor, 2000);

        return () => {
            mounted = false;
            clearInterval(timer);
        };
    }, []);

    const goTo = (path) => {
        window.location.href = path;
    };

    const logout = () => {
        localStorage.removeItem("cairUser");
        localStorage.removeItem("cairToken");
        window.location.href = "/login";
    };

    const formatNumber = (number) => {
        const n = Number(number);
        return Number.isFinite(n) ? n.toFixed(3) : "--";
    };

    const sensorDate = sensor?.receivedAt
        ? new Date(sensor.receivedAt)
        : sensor?.updatedAt
            ? new Date(sensor.updatedAt)
            : null;

    const validDate =
        sensorDate && !Number.isNaN(sensorDate.getTime());

    const impact = sensor?.impactDetected === true;

    return (
        <main className="dashboard-page">
            <div className="dashboard-content">

                <header className="dashboard-header">
                    <div>
                        <p className="welcome-small">Good Morning 👋</p>
                        <h1>
                            {user?.name ||
                                user?.fullName ||
                                user?.username ||
                                "User"}
                        </h1>
                        <div className="location">
                            <MapPin size={15} />
                            <span>Current Location</span>
                        </div>
                    </div>

                    <button
                        className="logout-btn"
                        onClick={logout}
                        aria-label="Logout"
                        title="Logout"
                    >
                        <LogOut size={19} />
                    </button>
                </header>

                <section className="risk-card">
                    <div className="risk-top">
                        <div>
                            <p className="section-label">
                                OVERALL ROAD RISK
                            </p>
                            <h2>LOW RISK</h2>
                            <p className="risk-description">
                                Roads are currently safe
                            </p>
                        </div>

                        <div className="risk-icon">
                            <ShieldAlert size={30} />
                        </div>
                    </div>

                    <div className="risk-bar">
                        <div className="risk-progress" />
                    </div>

                    <div className="risk-footer">
                        <span>Risk Score</span>
                        <strong>24 / 100</strong>
                    </div>
                </section>

                <section className="status-grid">
                    <div className="status-card">
                        <CloudRain size={25} />
                        <span>Weather</span>
                        <strong>Clear</strong>
                        <small>28°C</small>
                    </div>

                    <div className="status-card">
                        <Car size={25} />
                        <span>Traffic</span>
                        <strong>Normal</strong>
                        <small>Low congestion</small>
                    </div>

                    <div className="status-card">
                        <Navigation size={25} />
                        <span>Road</span>
                        <strong>Good</strong>
                        <small>Road condition</small>
                    </div>
                </section>

                {/* LIVE SENSOR DATA */}
                <section className="sensor-section">
                    <div className="sensor-heading">
                        <div>
                            <p className="sensor-eyebrow">
                                IOT MONITORING
                            </p>
                            <h2>
                                <Activity size={23} />
                                Live Sensor Data
                            </h2>
                            <p className="sensor-subtitle">
                                ESP32 + MPU6050 · MongoDB
                            </p>
                        </div>

                        <div className={`sensor-connection ${connected ? "" : "sensor-disconnected"}`}>
                            {connected ? (
                                <Wifi size={16} />
                            ) : (
                                <WifiOff size={16} />
                            )}
                            <span>
                                {connected ? "Connected" : "Disconnected"}
                            </span>
                        </div>
                    </div>

                    {!connected && (
                        <p className="sensor-error">
                            Backend connection unavailable. Check that the
                            backend server is running.
                        </p>
                    )}

                    <div className="sensor-grid">
                        <div className="sensor-card">
                            <span>Acceleration X</span>
                            <strong>
                                {sensor ? formatNumber(sensor.accelX) : "--"}
                            </strong>
                            <small>g</small>
                        </div>

                        <div className="sensor-card">
                            <span>Acceleration Y</span>
                            <strong>
                                {sensor ? formatNumber(sensor.accelY) : "--"}
                            </strong>
                            <small>g</small>
                        </div>

                        <div className="sensor-card">
                            <span>Acceleration Z</span>
                            <strong>
                                {sensor ? formatNumber(sensor.accelZ) : "--"}
                            </strong>
                            <small>g</small>
                        </div>

                        <div className="sensor-card total-g-card">
                            <span>
                                <Gauge size={16} /> Total G
                            </span>
                            <strong>
                                {sensor ? formatNumber(sensor.totalG) : "--"}
                            </strong>
                            <small>g</small>
                        </div>
                    </div>

                    <div className={`impact-status ${impact ? "impact-warning" : ""}`}>
                        <div className="impact-status-icon">
                            <ShieldAlert size={23} />
                        </div>

                        <div className="impact-status-text">
                            <span>Impact Monitoring</span>
                            <strong>
                                {!sensor
                                    ? "Waiting for sensor data"
                                    : impact
                                        ? "Potential Impact Detected"
                                        : "Normal"}
                            </strong>
                            <small>
                                {sensor
                                    ? sensor.impactReason || "No impact reported"
                                    : "Waiting for first reading"}
                            </small>
                        </div>
                    </div>

                    <div className="sensor-footer">
                        <div>
                            <Clock size={15} />
                            <span>Last sensor reading</span>
                        </div>
                        <strong>
                            {validDate
                                ? sensorDate.toLocaleString()
                                : "Not available"}
                        </strong>
                    </div>

                    <p className="sensor-refresh-note">
                        Auto-refresh: every 2 seconds
                        {lastChecked
                            ? ` · Last checked ${lastChecked.toLocaleTimeString()}`
                            : ""}
                    </p>
                </section>

                <h2 className="section-title">Quick Actions</h2>

                <section className="action-grid">
                    <button
                        className="action-card risk-action"
                        onClick={() => goTo("/risk-prediction")}
                    >
                        <ShieldAlert size={28} />
                        <div>
                            <strong>Check Road Risk</strong>
                            <span>Analyze your route</span>
                        </div>
                    </button>

                    <button
                        className="action-card sos-action"
                        onClick={() => goTo("/sos")}
                    >
                        <Phone size={28} />
                        <div>
                            <strong>SOS Emergency</strong>
                            <span>Get immediate help</span>
                        </div>
                    </button>

                    <button
                        className="action-card"
                        onClick={() => goTo("/hospitals")}
                    >
                        <Hospital size={28} />
                        <div>
                            <strong>Find Hospital</strong>
                            <span>Nearby emergency care</span>
                        </div>
                    </button>

                    <button
                        className="action-card"
                        onClick={() => goTo("/risk-map")}
                    >
                        <MapPin size={28} />
                        <div>
                            <strong>View Risk Map</strong>
                            <span>Risk zones &amp; locations</span>
                        </div>
                    </button>
                </section>

                <section className="emergency-card">
                    <div className="emergency-icon">
                        <Ambulance size={27} />
                    </div>

                    <div className="emergency-info">
                        <strong>Emergency Response</strong>
                        <p>Need immediate assistance?</p>
                    </div>

                    <button onClick={() => goTo("/sos")}>
                        SOS
                    </button>
                </section>
            </div>

            <nav className="bottom-nav">
                <button onClick={() => goTo("/profile")}>
                    <User size={21} />
                    <span>Profile</span>
                </button>

                <button className="active" onClick={() => goTo("/dashboard")}>
                    <Navigation size={21} />
                    <span>Home</span>
                </button>

                <button onClick={() => goTo("/risk-map")}>
                    <MapPin size={21} />
                    <span>Map</span>
                </button>

                <button onClick={() => goTo("/hospitals")}>
                    <Hospital size={21} />
                    <span>Hospitals</span>
                </button>

                <button onClick={() => goTo("/sos")}>
                    <Phone size={21} />
                    <span>Emergency</span>
                </button>
            </nav>
        </main>
    );
}

export default Dashboard;
