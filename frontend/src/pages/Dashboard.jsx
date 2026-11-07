import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
    Bell,
    Globe,
    Lock,
    Info,
    Users,
    Settings,
    Menu,
} from "lucide-react";

import "./Dashboard.css";

const API_URL = "http://localhost:5000/api/sensors/latest";

function Dashboard() {
    const [user, setUser] = useState({});
    const [sensor, setSensor] = useState(null);
    const [connected, setConnected] = useState(false);
    const [lastChecked, setLastChecked] = useState(null);

    // USER INFORMATION
    useEffect(() => {
        try {
            const storedUser = localStorage.getItem("cairUser");
            setUser(storedUser ? JSON.parse(storedUser) : {});
        } catch {
            setUser({});
        }
    }, []);

    // LIVE SENSOR DATA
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
                if (mounted) {
                    setConnected(false);
                }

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

    // NAVIGATION
    const goTo = (path) => {
        window.location.href = path;
    };

    // LOGOUT
    const logout = () => {
        localStorage.removeItem("cairUser");
        localStorage.removeItem("cairToken");
        window.location.href = "/login";
    };

    // FORMAT SENSOR VALUES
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

    // QUICK ACCESS
    const quickAccess = [
        {
            title: "Emergency SOS",
            description: "Access emergency assistance.",
            icon: "🚨",
            path: "/sos",
            emergency: true,
        },
        {
            title: "Family Dashboard",
            description: "View accident alerts, location and hospital details.",
            icon: "👨‍👩‍👧‍👦",
            path: "/family-dashboard",
        },
        {
            title: "Risk Map",
            description: "View road risk zones and locations.",
            icon: "🗺️",
            path: "/risk-map",
        },
        {
            title: "Risk Prediction",
            description: "Check road accident risk prediction.",
            icon: "🌦️",
            path: "/risk-prediction",
        },
        {
            title: "Hospitals",
            description: "Access nearby hospital information.",
            icon: "🏥",
            path: "/hospitals",
        },
        {
            title: "Emergency Contacts",
            description: "Access important emergency contacts.",
            icon: "📞",
            path: "/emergency-contacts",
        },
        {
            title: "Vehicle Details",
            description: "View your vehicle information.",
            icon: "🚗",
            path: "/vehicle-details",
        },
        {
            title: "My Profile",
            description: "View your personal profile.",
            icon: "👤",
            path: "/profile",
        },
    ];

    // SETTINGS
    const settingsOptions = [
        {
            title: "Notifications",
            description: "Manage notification preferences.",
            icon: "🔔",
            path: "/notification-settings",
        },
        {
            title: "Language",
            description: "Choose your preferred language.",
            icon: "🌐",
            path: "/language-settings",
        },
        {
            title: "Privacy & Security",
            description: "Manage privacy and security preferences.",
            icon: "🔒",
            path: "/privacy-security",
        },
        {
            title: "About CAIR",
            description: "Learn more about the CAIR project.",
            icon: "ℹ️",
            path: "/about-cair",
        },
    ];

    const renderCards = (items) =>
        items.map((item) => (
            <Link
                to={item.path}
                className={`dashboard-card ${
                    item.emergency ? "emergency-card" : ""
                }`}
                key={item.path}
            >
                <span className="dashboard-icon">
                    {item.icon}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="dashboard-open-link">
                    Open →
                </span>
            </Link>
        ));

    return (
        <div className="dashboard-page">

            {/* HEADER */}
            <header className="dashboard-header">
                <div className="dashboard-brand">
                    <h1>CAIR</h1>
                    <p>
                        Connected Accident Intelligence and Rescue System
                    </p>
                </div>

                <div className="header-actions">
                    <Link to="/" className="dashboard-home-link">
                        Home
                    </Link>

                    <button
                        className="logout-btn"
                        onClick={logout}
                        title="Logout"
                        aria-label="Logout"
                    >
                        <LogOut size={19} />
                    </button>
                </div>
            </header>

            <main className="dashboard-container">

                {/* WELCOME */}
                <section className="dashboard-welcome">
                    <div>
                        <p className="welcome-small">
                            Welcome to CAIR
                        </p>

                        <h2>
                            Hello,{" "}
                            {user?.name ||
                                user?.fullName ||
                                user?.username ||
                                "User"}
                            !
                        </h2>

                        <p>
                            Monitor road safety, access emergency assistance
                            and manage your rescue services from one place.
                        </p>

                        <div className="location">
                            <MapPin size={16} />
                            <span>Current Location</span>
                        </div>
                    </div>
                </section>

                {/* OVERALL ROAD RISK */}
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
                            <ShieldAlert size={32} />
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

                {/* WEATHER, TRAFFIC, ROAD */}
                <section className="status-grid">

                    <div className="status-card">
                        <CloudRain size={27} />
                        <span>Weather</span>
                        <strong>Clear</strong>
                        <small>28°C</small>
                    </div>

                    <div className="status-card">
                        <Car size={27} />
                        <span>Traffic</span>
                        <strong>Normal</strong>
                        <small>Low congestion</small>
                    </div>

                    <div className="status-card">
                        <Navigation size={27} />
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
                                <Activity size={24} />
                                Live Sensor Data
                            </h2>

                            <p className="sensor-subtitle">
                                ESP32 + MPU6050 · MongoDB
                            </p>
                        </div>

                        <div
                            className={`sensor-connection ${
                                connected ? "" : "sensor-disconnected"
                            }`}
                        >
                            {connected ? (
                                <Wifi size={17} />
                            ) : (
                                <WifiOff size={17} />
                            )}

                            <span>
                                {connected ? "Connected" : "Disconnected"}
                            </span>
                        </div>
                    </div>

                    {!connected && (
                        <p className="sensor-error">
                            Backend connection unavailable.
                            Check that the backend server is running.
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
                                <Gauge size={17} />
                                Total G
                            </span>

                            <strong>
                                {sensor ? formatNumber(sensor.totalG) : "--"}
                            </strong>

                            <small>g</small>
                        </div>

                    </div>

                    {/* IMPACT MONITORING */}
                    <div
                        className={`impact-status ${
                            impact ? "impact-warning" : ""
                        }`}
                    >
                        <div className="impact-status-icon">
                            <ShieldAlert size={25} />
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
                            <Clock size={16} />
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

                {/* QUICK ACTIONS */}
                <section className="dashboard-section">

                    <h2>Quick Actions</h2>

                    <div className="action-grid">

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
                            onClick={() => goTo("/hospital-emergency")}
                        >
                            <Hospital size={28} />
                            <div>
                                <strong>Hospital Portal</strong>
                                <span>Manage emergency requests</span>
                            </div>
                        </button>

                        <button
                            className="action-card"
                            onClick={() => goTo("/risk-map")}
                        >
                            <MapPin size={28} />
                            <div>
                                <strong>View Risk Map</strong>
                                <span>Risk zones and locations</span>
                            </div>
                        </button>

                    </div>
                </section>

                {/* EMERGENCY RESPONSE */}
                <section className="emergency-banner">

                    <div className="emergency-icon">
                        <Ambulance size={30} />
                    </div>

                    <div className="emergency-info">
                        <strong>Emergency Response</strong>
                        <p>Need immediate assistance?</p>
                    </div>

                    <button onClick={() => goTo("/sos")}>
                        SOS
                    </button>

                </section>

                {/* QUICK ACCESS */}
                <section className="dashboard-section">

                    <h2>Quick Access</h2>

                    <div className="dashboard-grid">
                        {renderCards(quickAccess)}
                    </div>

                </section>

                {/* SETTINGS */}
                <section className="dashboard-section">

                    <h2>
                        <Settings size={22} />
                        Settings
                    </h2>

                    <div className="dashboard-grid">
                        {renderCards(settingsOptions)}
                    </div>

                </section>

                {/* FOOTER */}
                <footer className="dashboard-footer">
                    <p>
                        CAIR — Connected Accident Intelligence and Rescue System
                    </p>

                    <span>AI & IoT Based Climate Resilient Rescue System</span>
                </footer>

            </main>

            {/* BOTTOM NAVIGATION */}
            <nav className="bottom-nav">

                <button onClick={() => goTo("/profile")}>
                    <User size={21} />
                    <span>Profile</span>
                </button>

                <button
                    className="active"
                    onClick={() => goTo("/dashboard")}
                >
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

        </div>
    );
}

export default Dashboard;