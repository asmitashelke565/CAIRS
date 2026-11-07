import { useState } from "react";
import {
    LayoutDashboard,
    Bell,
    Ambulance,
    BedDouble,
    History,
    Settings,
    Shield,
    Leaf,
    Hospital,
    MapPin,
    Clock,
    Users,
    CarFront,
    CheckCircle,
    Navigation,
    Activity,
    Flag,
    UserRound,
    Siren
} from "lucide-react";

import "./HospitalEmergencyDashboard.css";

function HospitalEmergencyDashboard() {

    const [status, setStatus] = useState("NEW REQUEST");
    const [ambulance, setAmbulance] = useState(false);

    const acceptRequest = () => {
        setStatus("ACCEPTED");
    };

    const rejectRequest = () => {
        setStatus("REJECTED");
        setAmbulance(false);
    };

    const dispatchAmbulance = () => {
        setAmbulance(true);
    };

    const resetDemo = () => {
        setStatus("NEW REQUEST");
        setAmbulance(false);
    };

    return (
        <div className="cair-hospital-dashboard">

            {/* SIDEBAR */}
            <aside className="cair-sidebar">

                <div className="cair-logo">
                    <div className="cair-logo-icon">
                        <Shield size={35} />
                    </div>

                    <div>
                        <h2>CAIR</h2>
                        <p>Climate Resilient<br />Rescue System</p>
                    </div>
                </div>

                <nav className="cair-sidebar-nav">

                    <div className="cair-nav-item active">
                        <LayoutDashboard size={19} />
                        <span>Dashboard</span>
                    </div>

                    <div className="cair-nav-item">
                        <Bell size={19} />
                        <span>Emergency Requests</span>
                    </div>

                    <div className="cair-nav-item">
                        <Ambulance size={19} />
                        <span>Ambulance Tracking</span>
                    </div>

                    <div className="cair-nav-item">
                        <BedDouble size={19} />
                        <span>Hospital Resources</span>
                    </div>

                    <div className="cair-nav-item">
                        <History size={19} />
                        <span>Emergency History</span>
                    </div>

                    <div className="cair-nav-item">
                        <Settings size={19} />
                        <span>Settings</span>
                    </div>

                </nav>

                <div className="cair-sidebar-footer">
                    <Leaf size={25} />
                    <div>
                        <strong>A Safer Tomorrow</strong>
                        <p>with CAIR</p>
                    </div>
                </div>

                <div className="cair-sidebar-wave">
                    <Activity size={120} strokeWidth={1} />
                </div>

            </aside>


            {/* MAIN AREA */}
            <main className="cair-main">

                {/* TOP HEADER */}
                <header className="cair-topbar">

                    <div className="cair-hospital-brand">
                        <div className="cair-hospital-brand-icon">
                            <Hospital size={38} />
                        </div>

                        <div>
                            <h2>Hadapsar Multispeciality Hospital</h2>
                            <p>Emergency Response Portal</p>
                        </div>
                    </div>

                    <div className="cair-topbar-right">

                        <span className="cair-online-status">
                            <span></span>
                            Hospital Online
                        </span>

                        <div className="cair-profile">
                            <UserRound size={23} />
                        </div>

                    </div>

                </header>


                <div className="cair-dashboard-content">

                    {/* STATISTICS */}
                    <section className="cair-stats-grid">

                        <div className="cair-stat-card red-stat">
                            <div className="cair-stat-icon">
                                <Bell size={30} />
                            </div>

                            <div>
                                <h2>1</h2>
                                <p>New Emergency<br />Requests</p>
                            </div>
                        </div>

                        <div className="cair-stat-card blue-stat">
                            <div className="cair-stat-icon">
                                <CheckCircle size={30} />
                            </div>

                            <div>
                                <h2>{status === "ACCEPTED" ? 1 : 0}</h2>
                                <p>Accepted<br />Requests</p>
                            </div>
                        </div>

                        <div className="cair-stat-card green-stat">
                            <div className="cair-stat-icon">
                                <Ambulance size={30} />
                            </div>

                            <div>
                                <h2>{ambulance ? 1 : 0}</h2>
                                <p>Ambulances<br />Dispatched</p>
                            </div>
                        </div>

                        <div className="cair-stat-card purple-stat">
                            <div className="cair-stat-icon">
                                <Users size={30} />
                            </div>

                            <div>
                                <h2>{ambulance ? 2 : 0}</h2>
                                <p>Patients<br />Rescued</p>
                            </div>
                        </div>

                    </section>


                    {/* MAIN DASHBOARD GRID */}
                    <section className="cair-emergency-layout">

                        {/* EMERGENCY REQUEST */}
                        <div className="cair-panel emergency-panel">

                            <div className="cair-panel-header">
                                <h3>
                                    <Siren size={21} />
                                    New Emergency Request
                                </h3>

                                <span className="cair-priority">
                                    <span></span>
                                    HIGH PRIORITY
                                </span>
                            </div>

                            <div className="cair-emergency-body">

                                {/* ACCIDENT VISUAL */}
                                <div className="cair-accident-visual">
                                    <CarFront size={75} />

                                    <div className="cair-accident-label">
                                        <Siren size={17} />
                                        Accident Detected
                                    </div>
                                </div>


                                {/* ACCIDENT DETAILS */}
                                <div className="cair-accident-details">

                                    <div className="cair-info-item">
                                        <div className="cair-info-icon">
                                            <CarFront size={19} />
                                        </div>

                                        <div>
                                            <small>Accident ID</small>
                                            <strong>CAIR-1025</strong>
                                        </div>
                                    </div>

                                    <div className="cair-info-item">
                                        <div className="cair-info-icon">
                                            <MapPin size={19} />
                                        </div>

                                        <div>
                                            <small>Location</small>
                                            <strong>GPS Location Detected</strong>
                                        </div>
                                    </div>

                                    <div className="cair-info-item">
                                        <div className="cair-info-icon">
                                            <Activity size={19} />
                                        </div>

                                        <div>
                                            <small>Severity</small>
                                            <strong className="cair-high-risk">
                                                HIGH
                                            </strong>
                                        </div>
                                    </div>

                                    <div className="cair-info-item">
                                        <div className="cair-info-icon">
                                            <Users size={19} />
                                        </div>

                                        <div>
                                            <small>Patient Count</small>
                                            <strong>2 Patients</strong>
                                        </div>
                                    </div>

                                    <div className="cair-info-item">
                                        <div className="cair-info-icon">
                                            <CarFront size={19} />
                                        </div>

                                        <div>
                                            <small>Emergency Type</small>
                                            <strong>Road Accident</strong>
                                        </div>
                                    </div>

                                    <div className="cair-info-item">
                                        <div className="cair-info-icon">
                                            <Clock size={19} />
                                        </div>

                                        <div>
                                            <small>Detection Time</small>
                                            <strong>10:45 PM</strong>
                                        </div>
                                    </div>

                                </div>

                            </div>


                            {/* ACTION BUTTONS */}
                            <div className="cair-emergency-actions">

                                {status === "NEW REQUEST" && (
                                    <>
                                        <button
                                            className="cair-accept-btn"
                                            onClick={acceptRequest}
                                        >
                                            <CheckCircle size={18} />
                                            Accept Request
                                        </button>

                                        <button
                                            className="cair-reject-btn"
                                            onClick={rejectRequest}
                                        >
                                            ✕ Reject Request
                                        </button>
                                    </>
                                )}

                                {status === "ACCEPTED" && !ambulance && (
                                    <button
                                        className="cair-dispatch-btn"
                                        onClick={dispatchAmbulance}
                                    >
                                        <Ambulance size={19} />
                                        Dispatch Ambulance
                                    </button>
                                )}

                                {(status === "REJECTED" || ambulance) && (
                                    <button
                                        className="cair-reset-btn"
                                        onClick={resetDemo}
                                    >
                                        Reset Demo
                                    </button>
                                )}

                            </div>

                        </div>


                        {/* ACCIDENT LOCATION */}
                        <div className="cair-panel location-panel">

                            <div className="cair-panel-header">
                                <h3>
                                    <MapPin size={20} />
                                    Accident Location
                                </h3>
                            </div>

                            <div className="cair-map">

                                <div className="cair-map-road road-one"></div>
                                <div className="cair-map-road road-two"></div>
                                <div className="cair-map-road road-three"></div>

                                <div className="cair-map-pin">
                                    <MapPin size={38} fill="#e63946" />
                                </div>

                                <span className="cair-map-location">
                                    Accident Location
                                </span>

                            </div>

                            <div className="cair-nearest-hospital">

                                <div className="cair-nearest-icon">
                                    <Hospital size={32} />
                                </div>

                                <div className="cair-nearest-info">
                                    <small>Nearest Hospital</small>
                                    <strong>Noble Hospital</strong>
                                    <span>2.5 km away</span>
                                </div>

                                <button className="cair-route-btn">
                                    <Navigation size={15} />
                                    View Route
                                </button>

                            </div>

                        </div>

                    </section>


                    {/* BOTTOM SECTION */}
                    <section className="cair-bottom-layout">

                        {/* RESPONSE TIMELINE */}
                        <div className="cair-panel timeline-panel">

                            <div className="cair-panel-header">
                                <h3>
                                    <Activity size={21} />
                                    Emergency Response Status
                                </h3>
                            </div>

                            <div className="cair-timeline">

                                <div className="cair-timeline-step completed-step">
                                    <div className="cair-timeline-icon">
                                        <CheckCircle size={22} />
                                    </div>

                                    <strong>Accident<br />Detected</strong>
                                    <small>10:45 PM</small>
                                </div>

                                <div className={`cair-timeline-step ${
                                    status !== "NEW REQUEST" ? "completed-step" : ""
                                }`}>
                                    <div className="cair-timeline-icon">
                                        <CheckCircle size={22} />
                                    </div>

                                    <strong>Hospital<br />Notified</strong>
                                    <small>10:46 PM</small>
                                </div>

                                <div className={`cair-timeline-step ${
                                    ambulance ? "completed-step" : ""
                                }`}>
                                    <div className="cair-timeline-icon">
                                        <Ambulance size={22} />
                                    </div>

                                    <strong>Ambulance<br />Dispatched</strong>
                                    <small>{ambulance ? "Dispatched" : "Pending"}</small>
                                </div>

                                <div className={`cair-timeline-step ${
                                    ambulance ? "completed-step" : ""
                                }`}>
                                    <div className="cair-timeline-icon">
                                        <Flag size={22} />
                                    </div>

                                    <strong>Rescue<br />Completed</strong>
                                    <small>{ambulance ? "In Progress" : "Pending"}</small>
                                </div>

                            </div>

                        </div>


                        {/* AMBULANCE STATUS */}
                        <div className="cair-panel ambulance-panel">

                            <div className="cair-panel-header">
                                <h3>
                                    <Ambulance size={21} />
                                    Ambulance Status
                                </h3>
                            </div>

                            <div className="cair-ambulance-content">

                                <div className="cair-ambulance-visual">
                                    <Ambulance size={85} />
                                </div>

                                <div className="cair-ambulance-details">

                                    <span className={`cair-standby ${
                                        ambulance ? "dispatched-status" : ""
                                    }`}>
                                        <span></span>
                                        {ambulance ? "Dispatched" : "On Standby"}
                                    </span>

                                    <p>ETA: 8 Minutes</p>

                                </div>

                            </div>

                        </div>

                    </section>


                    <div className="cair-dashboard-footer">
                        CAIR – Climate Resilient Rescue System
                        <span>Prototype Demonstration</span>
                    </div>

                </div>

            </main>

        </div>
    );
}

export default HospitalEmergencyDashboard;