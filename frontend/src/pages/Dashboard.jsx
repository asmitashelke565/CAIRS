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
} from "lucide-react";

import "../styles/Dashboard.css";

function Dashboard() {
    const user = JSON.parse(localStorage.getItem("cairUser"));

    const handleLogout = () => {
        localStorage.removeItem("cairUser");
        window.location.href = "/login";
    };

    return (
        <div className="dashboard-page">

            {/* Header */}
            <header className="dashboard-header">
                <div>
                    <p className="welcome-small">Good Morning 👋</p>

                    <h1>
                        {user?.name || "User"}
                    </h1>

                    <div className="location">
                        <MapPin size={15} />
                        <span>Current Location</span>
                    </div>
                </div>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                    title="Logout"
                >
                    <LogOut size={19} />
                </button>
            </header>


            {/* Overall Risk */}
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
                    <div className="risk-progress"></div>
                </div>

                <div className="risk-footer">
                    <span>Risk Score</span>
                    <strong>24 / 100</strong>
                </div>

            </section>


            {/* Weather / Traffic / Road */}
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


            {/* Quick Actions */}
            <h2 className="section-title">
                Quick Actions
            </h2>

            <section className="action-grid">

                <button
                    className="action-card risk-action"
                    onClick={() => {
                        window.location.href = "/risk";
                    }}
                >
                    <ShieldAlert size={28} />

                    <div>
                        <strong>Check Road Risk</strong>
                        <span>Analyze your route</span>
                    </div>
                </button>


                <button
                    className="action-card sos-action"
                    onClick={() => {
                        window.location.href = "/sos";
                    }}
                >
                    <Phone size={28} />

                    <div>
                        <strong>SOS Emergency</strong>
                        <span>Get immediate help</span>
                    </div>
                </button>


                <button
                    className="action-card"
                    onClick={() => {
                        window.location.href = "/hospitals";
                    }}
                >
                    <Hospital size={28} />

                    <div>
                        <strong>Find Hospital</strong>
                        <span>Nearby emergency care</span>
                    </div>
                </button>


                <button
                    className="action-card"
                    onClick={() => {
                        window.location.href = "/map";
                    }}
                >
                    <MapPin size={28} />

                    <div>
                        <strong>View Map</strong>
                        <span>Risk zones & locations</span>
                    </div>
                </button>

            </section>


            {/* Emergency */}
            <section className="emergency-card">

                <div className="emergency-icon">
                    <Ambulance size={27} />
                </div>

                <div>
                    <strong>Emergency Response</strong>

                    <p>
                        Need immediate assistance?
                    </p>
                </div>

                <button
                    onClick={() => {
                        window.location.href = "/sos";
                    }}
                >
                    SOS
                </button>

            </section>


            {/* Bottom Navigation */}
            <nav className="bottom-nav">

                <button className="active">
                    <Navigation size={21} />
                    <span>Home</span>
                </button>

                <button
                    onClick={() => {
                        window.location.href = "/map";
                    }}
                >
                    <MapPin size={21} />
                    <span>Map</span>
                </button>

                <button
                    onClick={() => {
                        window.location.href = "/hospitals";
                    }}
                >
                    <Hospital size={21} />
                    <span>Hospitals</span>
                </button>

                <button
                    onClick={() => {
                        window.location.href = "/sos";
                    }}
                >
                    <Phone size={21} />
                    <span>Emergency</span>
                </button>

            </nav>

        </div>
    );
}

export default Dashboard;