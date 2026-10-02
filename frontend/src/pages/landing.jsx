import { ShieldCheck, CloudRain, MapPin, Bell, Hospital } from "lucide-react";
import "../styles/Landing.css";
import cairRoad from "../assets/cair-road.png";

function Landing() {
    return (
        <div className="landing-page">
            <div className="landing-card">

                {/* Logo */}
                <div className="landing-logo">
                    <div className="logo-icon">
                        <ShieldCheck size={42} />
                    </div>

                    <h1>CAIR</h1>

                    <p>
                        AI & IoT Based Climate Resilient
                        <br />
                        Rescue System
                    </p>
                </div>

                {/* Tagline */}
                <div className="landing-tagline">
                    Predict • Detect • Locate • Alert • Rescue
                </div>

                {/* Feature Icons */}
                <div className="landing-features">
                    <div className="feature">
                        <CloudRain />
                        <span>Climate</span>
                    </div>

                    <div className="feature">
                        <MapPin />
                        <span>Locate</span>
                    </div>

                    <div className="feature">
                        <Bell />
                        <span>Alert</span>
                    </div>

                    <div className="feature">
                        <Hospital />
                        <span>Rescue</span>
                    </div>
                </div>

                {/* Road illustration */}
<div className="road-scene">
    <img src={cairRoad} alt="CAIR road safety" />
</div>

                {/* Description */}
                <p className="landing-description">
                    AI-powered road safety and
                    <br />
                    emergency response.
                </p>

                {/* Button */}
                <button
                    className="get-started-btn"
                    onClick={() => {
                        window.location.href = "/login";
                    }}
                >
                    Get Started
                </button>

                {/* Login */}
                <p className="landing-login">
                    Already have an account?
                    <span
                        onClick={() => {
                            window.location.href = "/login";
                        }}
                    >
                        Login
                    </span>
                </p>

            </div>
        </div>
    );
}

export default Landing;