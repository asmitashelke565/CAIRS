import {   
    ArrowLeft,   
    User,   
    Car,   
    MapPin,   
    Bell,   
    Globe,   
    Shield,   
    Info,   
    Plus,   
    ChevronRight,   
    Home,   
    Map,   
    Phone,   
} from "lucide-react";   
   
import "../styles/Profile.css";   
   
function Profile() {   
    const user = JSON.parse(localStorage.getItem("cairUser")) || {};   
   
    const name = user.name || "Alex Sharma";   
    const email = user.email || "alex123@gmail.com";   
    const phone = user.phone || "+91 98765 43210";   
    const vehicle = user.vehicle || "MH 12 AB 1234";   
   
    return (   
        <div className="profile-page">   
   
            {/* Top Header */}   
            <header className="profile-topbar">   
   
                <button   
                    className="back-btn"   
                    onClick={() => {   
                        window.location.href = "/dashboard";   
                    }}   
                >   
                    <ArrowLeft size={21} />   
                </button>   
   
                <h1>Profile & Settings</h1>   
   
            </header>   
   
   
            {/* Profile Information */}   
            <section className="profile-user-card">   
   
                <div className="profile-avatar">   
                    <User size={48} />   
                </div>   
   
                <div className="profile-user-info">   
                    <h2>{name}</h2>   
   
                    <p>{email}</p>   
   
                    <p>{phone}</p>   
                </div>   
   
            </section>   
   
   
            {/* Vehicle Details */}   
            <section className="settings-card">   
   
                <div   
                    className="setting-item"   
                    onClick={() => {   
                        window.location.href = "/vehicle-details";   
                    }}   
                    style={{ cursor: "pointer" }}   
                >   
   
                    <div className="setting-icon">   
                        <Car size={20} />   
                    </div>   
   
                    <div className="setting-content">   
                        <strong>Vehicle Details</strong>   
   
                        <span>{vehicle}</span>   
   
                        <span>Maruti Suzuki Swift</span>   
                    </div>   
   
                    <ChevronRight size={19} />   
   
                </div>   
   
            </section>   
   
   
            {/* Emergency Contacts */}   
            <section className="settings-card">   
   
                <div   
                    className="setting-item"   
                    onClick={() => {   
                        window.location.href = "/emergency-contacts";   
                    }}   
                    style={{ cursor: "pointer" }}   
                >   
   
                    <div className="setting-icon">   
                        <MapPin size={20} />   
                    </div>   
   
                    <div className="setting-content">   
                        <strong>Emergency Contacts</strong>   
                    </div>   
   
                    <ChevronRight size={19} />   
   
                </div>   
   
   
                <div className="contact-row">   
   
                    <User size={17} />   
   
                    <span>Mom</span>   
   
                    <strong>+91 98765 43210</strong>   
   
                </div>   
   
   
                <div className="contact-row">   
   
                    <User size={17} />   
   
                    <span>Dad</span>   
   
                    <strong>+91 87654 32109</strong>   
   
                </div>   
   
   
                <div   
                    className="add-contact"   
                    onClick={() => {   
                        window.location.href = "/emergency-contacts";   
                    }}   
                    style={{ cursor: "pointer" }}   
                >   
   
                    <Plus size={18} />   
   
                    <span>Add Contact</span>   
   
                </div>   
   
            </section>   
   
   
            {/* Settings */}   
            <section className="settings-card">   
   
                {/* Location */}   
                <div   
                    className="setting-row"   
                    onClick={() => {   
                        if (!navigator.geolocation) {   
                            alert(   
                                "Geolocation is not supported by this browser."   
                            );   
                            return;   
                        }   
   
                        navigator.geolocation.getCurrentPosition(   
                            (position) => {   
                                const location = {   
                                    latitude: position.coords.latitude,   
                                    longitude: position.coords.longitude,   
                                    accuracy: position.coords.accuracy,   
                                };   
   
                                localStorage.setItem(   
                                    "cairLocation",   
                                    JSON.stringify(location)   
                                );   
   
                               
                            },   
                            (error) => {   
                                if (error.code === 1) {   
                                    alert(   
                                        "Location permission denied. Please allow location access from your browser."   
                                    );   
                                } else if (error.code === 2) {   
                                    alert(   
                                        "Your actual location could not be determined."   
                                    );   
                                } else if (error.code === 3) {   
                                    alert(   
                                        "Location request timed out. Please try again."   
                                    );   
                                } else {   
                                    alert(   
                                        "Unable to get your location."   
                                    );   
                                }   
                            },   
                            {   
                                enableHighAccuracy: true,   
                                timeout: 15000,   
                                maximumAge: 0,   
                            }   
                        );   
                    }}   
                    style={{ cursor: "pointer" }}   
                >   
   
                    <div className="row-left">   
   
                        <MapPin size={19} />   
   
                        <span>Location Permission</span>   
   
                    </div>   
   
                    <ChevronRight size={18} />   
   
                </div>   
   
   
                {/* Notifications */}   
                <div className="setting-row">   
   
                    <div className="row-left">   
   
                        <Bell size={19} />   
   
                        <span>Notification Settings</span>   
   
                    </div>   
   
                    <ChevronRight size={18} />   
   
                </div>   
   
   
                {/* Language */}   
                <div className="setting-row">   
   
                    <div className="row-left">   
   
                        <Globe size={19} />   
   
                        <span>Language</span>   
   
                    </div>   
   
                    <div className="row-right">   
   
                        <small>English</small>   
   
                        <ChevronRight size={18} />   
   
                    </div>   
   
                </div>   
   
   
                {/* Privacy */}   
                <div className="setting-row">   
   
                    <div className="row-left">   
   
                        <Shield size={19} />   
   
                        <span>Privacy & Security</span>   
   
                    </div>   
   
                    <ChevronRight size={18} />   
   
                </div>   
   
   
                {/* About */}   
                <div className="setting-row">   
   
                    <div className="row-left">   
   
                        <Info size={19} />   
   
                        <span>About CAIR</span>   
   
                    </div>   
   
                    <ChevronRight size={18} />   
   
                </div>   
   
            </section>   
   
   
            {/* Bottom Navigation */}   
            <nav className="profile-bottom-nav">   
   
                <button   
                    onClick={() => {   
                        window.location.href = "/dashboard";   
                    }}   
                >   
                    <Home size={19} />   
                    <span>Home</span>   
                </button>   
   
   
                <button   
                    onClick={() => {   
                        window.location.href = "/risk-map";   
                    }}   
                >   
                    <Map size={19} />   
                    <span>Risk Map</span>   
                </button>   
   
   
                <button   
                    onClick={() => {   
                        window.location.href = "/sos";   
                    }}   
                >   
                    <Phone size={19} />   
                    <span>Emergency</span>   
                </button>   
   
   
                <button className="active">   
   
                    <User size={19} />   
   
                    <span>Profile</span>   
   
                </button>   
   
            </nav>   
   
        </div>   
    );   
}   
   
export default Profile;