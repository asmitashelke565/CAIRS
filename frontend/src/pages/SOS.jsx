import {
    Ambulance,
    Phone,
    MapPin,
    Navigation,
    ArrowLeft,
} from "lucide-react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SOS() {
    const navigate = useNavigate();

    const [location, setLocation] = useState(null);
    const [locationStatus, setLocationStatus] = useState(
        "Location not shared yet"
    );

    const getLocation = async () => {
        if (!navigator.geolocation) {
            setLocationStatus(
                "Location is not supported by this browser"
            );
            return;
        }

        setLocationStatus("Getting your location...");

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                setLocation({
                    latitude,
                    longitude,
                });

                setLocationStatus(
                    "Location detected. Sending emergency request..."
                );

                const user = JSON.parse(
                    localStorage.getItem("cairUser")
                );

                try {
                    const response = await fetch(
                        "http://localhost:5000/api/emergency",
                        {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify({
                                userId: user?._id,
                                name: user?.name,
                                phone:
                                    user?.mobile ||
                                    user?.phone,
                                latitude,
                                longitude,
                            }),
                        }
                    );

                    const data = await response.json();

                    if (!response.ok) {
                        throw new Error(
                            data.message ||
                                "Emergency request failed"
                        );
                    }

                    setLocationStatus(
                        "Emergency request sent successfully"
                    );
                } catch (error) {
                    console.error(
                        "Emergency request error:",
                        error
                    );

                    setLocationStatus(
                        "Location detected, but emergency request could not be sent."
                    );
                }
            },
            () => {
                setLocationStatus(
                    "Unable to access location. Please allow location permission."
                );
            }
        );
    };

    const callEmergency = () => {
        window.location.href = "tel:112";
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#f7f9fc",
                padding: "20px",
                boxSizing: "border-box",
                fontFamily: "Arial, sans-serif",
            }}
        >
            {/* Header */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "15px",
                    marginBottom: "25px",
                }}
            >
                <button
                    onClick={() => navigate("/dashboard")}
                    style={{
                        border: "none",
                        background: "white",
                        width: "42px",
                        height: "42px",
                        borderRadius: "12px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow:
                            "0 2px 8px rgba(0,0,0,0.08)",
                    }}
                >
                    <ArrowLeft size={21} />
                </button>

                <div>
                    <h1
                        style={{
                            margin: 0,
                            fontSize: "25px",
                            color: "#1f2937",
                        }}
                    >
                        Emergency SOS
                    </h1>

                    <p
                        style={{
                            margin: "5px 0 0",
                            color: "#6b7280",
                        }}
                    >
                        Get immediate emergency assistance
                    </p>
                </div>
            </div>

            {/* Emergency Section */}
            <div
                style={{
                    background: "#fff1f2",
                    borderRadius: "20px",
                    padding: "30px 20px",
                    textAlign: "center",
                    marginBottom: "20px",
                    border: "1px solid #fecdd3",
                }}
            >
                <div
                    style={{
                        width: "80px",
                        height: "80px",
                        borderRadius: "50%",
                        background: "#dc2626",
                        color: "white",
                        margin: "0 auto 18px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <Ambulance size={40} />
                </div>

                <h2
                    style={{
                        margin: "0 0 10px",
                        color: "#991b1b",
                    }}
                >
                    Need Emergency Help?
                </h2>

                <p
                    style={{
                        color: "#7f1d1d",
                        marginBottom: "25px",
                    }}
                >
                    Contact emergency services immediately.
                </p>

                <button
                    onClick={callEmergency}
                    style={{
                        width: "100%",
                        border: "none",
                        background: "#dc2626",
                        color: "white",
                        padding: "16px",
                        borderRadius: "14px",
                        fontSize: "18px",
                        fontWeight: "bold",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "10px",
                    }}
                >
                    <Phone size={22} />
                    Call Emergency 112
                </button>
            </div>

            {/* Location */}
            <div
                style={{
                    background: "white",
                    borderRadius: "18px",
                    padding: "20px",
                    marginBottom: "20px",
                    boxShadow:
                        "0 2px 10px rgba(0,0,0,0.06)",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginBottom: "12px",
                    }}
                >
                    <MapPin size={23} />

                    <h3 style={{ margin: 0 }}>
                        Emergency Location
                    </h3>
                </div>

                <p
                    style={{
                        color: "#6b7280",
                        fontSize: "14px",
                    }}
                >
                    {locationStatus}
                </p>

                {location && (
                    <div
                        style={{
                            background: "#f3f4f6",
                            padding: "12px",
                            borderRadius: "10px",
                            marginBottom: "15px",
                            fontSize: "14px",
                        }}
                    >
                        <div>
                            Latitude:{" "}
                            {location.latitude.toFixed(6)}
                        </div>

                        <div>
                            Longitude:{" "}
                            {location.longitude.toFixed(6)}
                        </div>
                    </div>
                )}

                <button
                    onClick={getLocation}
                    style={{
                        width: "100%",
                        border: "1px solid #d1d5db",
                        background: "white",
                        padding: "13px",
                        borderRadius: "12px",
                        cursor: "pointer",
                        fontWeight: "600",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                    }}
                >
                    <Navigation size={19} />
                    Get My Location
                </button>
            </div>

            {/* Emergency Information */}
            <div
                style={{
                    background: "white",
                    borderRadius: "18px",
                    padding: "20px",
                    boxShadow:
                        "0 2px 10px rgba(0,0,0,0.06)",
                }}
            >
                <h3 style={{ marginTop: 0 }}>
                    Emergency Information
                </h3>

                <p
                    style={{
                        color: "#6b7280",
                        lineHeight: "1.6",
                        fontSize: "14px",
                    }}
                >
                    In case of a serious emergency, call 112
                    immediately. Allow location access so your
                    current coordinates can be used for emergency
                    assistance.
                </p>
            </div>
        </div>
    );
}

export default SOS;