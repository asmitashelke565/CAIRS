import { useState } from "react";

function Hospital() {
    const [location, setLocation] = useState(null);
    const [hospitals, setHospitals] = useState([]);
    const [loading, setLoading] = useState(false);
    const [locationLoading, setLocationLoading] = useState(false);
    const [error, setError] = useState("");

    const getNearbyHospitals = () => {
        setLocationLoading(true);
        setLoading(false);
        setError("");
        setHospitals([]);

        if (!navigator.geolocation) {
            setError(
                "Your browser does not support location services."
            );
            setLocationLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                setLocation({
                    latitude,
                    longitude,
                });

                setLocationLoading(false);
                setLoading(true);

                try {
                    const response = await fetch(
                        `http://localhost:5000/api/hospitals/nearby?latitude=${latitude}&longitude=${longitude}`
                    );

                    const data = await response.json();

                    if (!response.ok) {
                        throw new Error(
                            data.message ||
                                "Failed to load nearby hospitals."
                        );
                    }

                    setHospitals(data.hospitals || []);
                } catch (err) {
                    console.error(
                        "Hospital fetch error:",
                        err
                    );

                    setError(
                        "Unable to load hospital data. Please check that the backend server is running."
                    );
                } finally {
                    setLoading(false);
                }
            },
            (err) => {
                console.error(
                    "Location error:",
                    err
                );

                setLocationLoading(false);

                if (err.code === 1) {
                    setError(
                        "Location permission was denied. Please allow location access in your browser."
                    );
                } else if (err.code === 2) {
                    setError(
                        "Your current location could not be determined."
                    );
                } else if (err.code === 3) {
                    setError(
                        "Location request timed out. Please try again."
                    );
                } else {
                    setError(
                        "Unable to get your current location."
                    );
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 300000,
            }
        );
    };

    const getDirections = (hospital) => {
        if (
            hospital.latitude === undefined ||
            hospital.longitude === undefined
        ) {
            return;
        }

        const url =
            "https://www.google.com/maps/dir/?api=1" +
            `&destination=${hospital.latitude},${hospital.longitude}`;

        window.open(url, "_blank");
    };

    const callHospital = (phone) => {
        if (!phone) {
            return;
        }

        window.location.href = `tel:${phone}`;
    };

    const goToDashboard = () => {
        window.location.href = "/dashboard";
    };

    const goToRiskMap = () => {
        window.location.href = "/risk-map";
    };

    const goToSOS = () => {
        window.location.href = "/sos";
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#f5f7fb",
                paddingBottom: "90px",
                fontFamily:
                    "Arial, Helvetica, sans-serif",
            }}
        >
            {/* Header */}
            <header
                style={{
                    background: "#ffffff",
                    padding: "25px 30px",
                    boxShadow:
                        "0 2px 10px rgba(0,0,0,0.08)",
                }}
            >
                <div
                    style={{
                        maxWidth: "1100px",
                        margin: "0 auto",
                    }}
                >
                    <h1
                        style={{
                            margin: 0,
                            color: "#111827",
                            fontSize: "30px",
                        }}
                    >
                        🏥 Find Nearby Hospitals
                    </h1>

                    <p
                        style={{
                            marginTop: "8px",
                            marginBottom: 0,
                            color: "#6b7280",
                            fontSize: "16px",
                        }}
                    >
                        Find nearby hospitals for
                        accidents and medical
                        emergencies.
                    </p>
                </div>
            </header>

            {/* Main Content */}
            <main
                style={{
                    maxWidth: "1100px",
                    margin: "30px auto",
                    padding: "0 20px",
                }}
            >
                {/* Location Card */}
                <section
                    style={{
                        background: "#ffffff",
                        borderRadius: "16px",
                        padding: "25px",
                        boxShadow:
                            "0 4px 15px rgba(0,0,0,0.08)",
                        marginBottom: "25px",
                    }}
                >
                    <h2
                        style={{
                            marginTop: 0,
                            color: "#111827",
                            fontSize: "22px",
                        }}
                    >
                        📍 Your Location
                    </h2>

                    <p
                        style={{
                            color: "#6b7280",
                            lineHeight: 1.6,
                        }}
                    >
                        We will use your current
                        location to find nearby
                        hospitals and emergency
                        medical facilities.
                    </p>

                    <button
                        onClick={getNearbyHospitals}
                        disabled={
                            locationLoading ||
                            loading
                        }
                        style={{
                            border: "none",
                            borderRadius: "10px",
                            padding: "14px 24px",
                            background:
                                locationLoading ||
                                loading
                                    ? "#9ca3af"
                                    : "#dc2626",
                            color: "#ffffff",
                            fontSize: "16px",
                            fontWeight: "600",
                            cursor:
                                locationLoading ||
                                loading
                                    ? "not-allowed"
                                    : "pointer",
                        }}
                    >
                        {locationLoading
                            ? "📍 Detecting Location..."
                            : loading
                            ? "🔎 Finding Hospitals..."
                            : "📍 Use My Location"}
                    </button>

                    {/* Location Information */}
                    {location && (
                        <div
                            style={{
                                marginTop: "18px",
                                padding: "15px",
                                background: "#f0fdf4",
                                border:
                                    "1px solid #bbf7d0",
                                borderRadius: "10px",
                                color: "#166534",
                            }}
                        >
                            <strong>
                                Location detected
                                successfully ✅
                            </strong>

                            <div
                                style={{
                                    marginTop: "8px",
                                    lineHeight: 1.7,
                                }}
                            >
                                Latitude:{" "}
                                {location.latitude.toFixed(
                                    6
                                )}
                                <br />
                                Longitude:{" "}
                                {location.longitude.toFixed(
                                    6
                                )}
                            </div>
                        </div>
                    )}

                    {/* Error */}
                    {error && (
                        <div
                            style={{
                                marginTop: "18px",
                                padding: "15px",
                                background: "#fef2f2",
                                border:
                                    "1px solid #fecaca",
                                color: "#b91c1c",
                                borderRadius: "10px",
                                lineHeight: 1.5,
                            }}
                        >
                            ⚠️ {error}
                        </div>
                    )}
                </section>

                {/* Loading */}
                {loading && (
                    <div
                        style={{
                            background: "#ffffff",
                            borderRadius: "15px",
                            padding: "35px",
                            textAlign: "center",
                            marginBottom: "25px",
                            boxShadow:
                                "0 3px 12px rgba(0,0,0,0.07)",
                        }}
                    >
                        <div
                            style={{
                                fontSize: "40px",
                                marginBottom: "10px",
                            }}
                        >
                            🏥
                        </div>

                        <h3
                            style={{
                                margin: 0,
                                color: "#111827",
                            }}
                        >
                            Finding Nearby Hospitals
                        </h3>

                        <p
                            style={{
                                color: "#6b7280",
                            }}
                        >
                            Please wait while we search
                            for hospitals near your
                            location.
                        </p>
                    </div>
                )}

                {/* Hospital Results */}
                {!loading &&
                    hospitals.length > 0 && (
                        <section>
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent:
                                        "space-between",
                                    alignItems:
                                        "center",
                                    marginBottom:
                                        "18px",
                                    flexWrap: "wrap",
                                    gap: "10px",
                                }}
                            >
                                <h2
                                    style={{
                                        margin: 0,
                                        color: "#111827",
                                    }}
                                >
                                    🏥 Nearby Hospitals
                                </h2>

                                <span
                                    style={{
                                        background:
                                            "#e0f2fe",
                                        color:
                                            "#0369a1",
                                        padding:
                                            "7px 12px",
                                        borderRadius:
                                            "20px",
                                        fontWeight:
                                            "600",
                                    }}
                                >
                                    {hospitals.length}{" "}
                                    hospitals found
                                </span>
                            </div>

                            <div
                                style={{
                                    display: "grid",
                                    gap: "18px",
                                }}
                            >
                                {hospitals.map(
                                    (hospital) => (
                                        <div
                                            key={
                                                hospital.id
                                            }
                                            style={{
                                                background:
                                                    "#ffffff",
                                                borderRadius:
                                                    "15px",
                                                padding:
                                                    "22px",
                                                boxShadow:
                                                    "0 3px 12px rgba(0,0,0,0.07)",
                                                borderLeft:
                                                    hospital.emergencySuitable
                                                        ? "5px solid #16a34a"
                                                        : "5px solid #d1d5db",
                                            }}
                                        >
                                            <div
                                                style={{
                                                    display:
                                                        "flex",
                                                    justifyContent:
                                                        "space-between",
                                                    alignItems:
                                                        "flex-start",
                                                    gap: "20px",
                                                    flexWrap:
                                                        "wrap",
                                                }}
                                            >
                                                {/* Hospital Details */}
                                                <div
                                                    style={{
                                                        flex: 1,
                                                        minWidth:
                                                            "260px",
                                                    }}
                                                >
                                                    <h3
                                                        style={{
                                                            margin:
                                                                "0 0 10px 0",
                                                            color:
                                                                "#111827",
                                                            fontSize:
                                                                "20px",
                                                        }}
                                                    >
                                                        {
                                                            hospital.name
                                                        }
                                                    </h3>

                                                    {/* Emergency Badge */}
                                                    {hospital.emergencySuitable && (
                                                        <span
                                                            style={{
                                                                display:
                                                                    "inline-block",
                                                                background:
                                                                    "#dcfce7",
                                                                color:
                                                                    "#166534",
                                                                padding:
                                                                    "5px 10px",
                                                                borderRadius:
                                                                    "20px",
                                                                fontSize:
                                                                    "13px",
                                                                fontWeight:
                                                                    "600",
                                                                marginRight:
                                                                    "8px",
                                                                marginBottom:
                                                                    "10px",
                                                            }}
                                                        >
                                                            🚑
                                                            Emergency
                                                            Suitable
                                                        </span>
                                                    )}

                                                    {/* Specialized Badge */}
                                                    {hospital.specialized && (
                                                        <span
                                                            style={{
                                                                display:
                                                                    "inline-block",
                                                                background:
                                                                    "#f3f4f6",
                                                                color:
                                                                    "#4b5563",
                                                                padding:
                                                                    "5px 10px",
                                                                borderRadius:
                                                                    "20px",
                                                                fontSize:
                                                                    "13px",
                                                                marginBottom:
                                                                    "10px",
                                                            }}
                                                        >
                                                            Specialized
                                                            Facility
                                                        </span>
                                                    )}

                                                    <p
                                                        style={{
                                                            color:
                                                                "#6b7280",
                                                            margin:
                                                                "8px 0",
                                                            lineHeight:
                                                                1.5,
                                                        }}
                                                    >
                                                        📍{" "}
                                                        {hospital.address ||
                                                            "Address not available"}
                                                    </p>

                                                    <p
                                                        style={{
                                                            color:
                                                                "#2563eb",
                                                            fontWeight:
                                                                "600",
                                                            margin:
                                                                "10px 0",
                                                        }}
                                                    >
                                                        📏{" "}
                                                        {
                                                            hospital.distanceKm
                                                        }{" "}
                                                        km away
                                                    </p>

                                                    {hospital.phone && (
                                                        <p
                                                            style={{
                                                                color:
                                                                    "#374151",
                                                                margin:
                                                                    "8px 0",
                                                            }}
                                                        >
                                                            📞{" "}
                                                            {
                                                                hospital.phone
                                                            }
                                                        </p>
                                                    )}
                                                </div>

                                                {/* Buttons */}
                                                <div
                                                    style={{
                                                        display:
                                                            "flex",
                                                        gap: "10px",
                                                        flexWrap:
                                                            "wrap",
                                                    }}
                                                >
                                                    {hospital.phone && (
                                                        <button
                                                            onClick={() =>
                                                                callHospital(
                                                                    hospital.phone
                                                                )
                                                            }
                                                            style={{
                                                                border:
                                                                    "none",
                                                                background:
                                                                    "#16a34a",
                                                                color:
                                                                    "#ffffff",
                                                                padding:
                                                                    "11px 16px",
                                                                borderRadius:
                                                                    "8px",
                                                                cursor:
                                                                    "pointer",
                                                                fontWeight:
                                                                    "600",
                                                            }}
                                                        >
                                                            📞
                                                            Call
                                                        </button>
                                                    )}

                                                    <button
                                                        onClick={() =>
                                                            getDirections(
                                                                hospital
                                                            )
                                                        }
                                                        style={{
                                                            border:
                                                                "none",
                                                            background:
                                                                "#2563eb",
                                                            color:
                                                                "#ffffff",
                                                            padding:
                                                                "11px 16px",
                                                            borderRadius:
                                                                "8px",
                                                            cursor:
                                                                "pointer",
                                                            fontWeight:
                                                                "600",
                                                        }}
                                                    >
                                                        🗺️
                                                        Directions
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                )}
                            </div>
                        </section>
                    )}

                {/* Empty State */}
                {!loading &&
                    !error &&
                    hospitals.length === 0 && (
                        <div
                            style={{
                                background:
                                    "#ffffff",
                                padding: "45px 25px",
                                borderRadius: "15px",
                                textAlign: "center",
                                color: "#6b7280",
                                boxShadow:
                                    "0 3px 12px rgba(0,0,0,0.07)",
                            }}
                        >
                            <div
                                style={{
                                    fontSize: "50px",
                                    marginBottom:
                                        "10px",
                                }}
                            >
                                🏥
                            </div>

                            <h3
                                style={{
                                    color: "#111827",
                                }}
                            >
                                Find Nearby Hospitals
                            </h3>

                            <p>
                                Click{" "}
                                <strong>
                                    Use My Location
                                </strong>{" "}
                                to find hospitals near
                                you.
                            </p>
                        </div>
                    )}
            </main>

            {/* Bottom Navigation */}
            <nav
                style={{
                    position: "fixed",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: "#ffffff",
                    borderTop:
                        "1px solid #e5e7eb",
                    display: "flex",
                    justifyContent:
                        "space-around",
                    alignItems: "center",
                    padding: "12px 10px",
                    boxShadow:
                        "0 -2px 10px rgba(0,0,0,0.08)",
                    zIndex: 1000,
                }}
            >
                <button
                    onClick={goToDashboard}
                    style={{
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                        fontSize: "14px",
                        color: "#374151",
                    }}
                >
                    🏠 Home
                </button>

                <button
                    onClick={goToRiskMap}
                    style={{
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                        fontSize: "14px",
                        color: "#374151",
                    }}
                >
                    🗺️ Risk Map
                </button>

                <button
                    onClick={goToSOS}
                    style={{
                        border: "none",
                        background: "none",
                        cursor: "pointer",
                        fontSize: "14px",
                        color: "#dc2626",
                        fontWeight: "600",
                    }}
                >
                    🚨 Emergency
                </button>
            </nav>
        </div>
    );
}

export default Hospital;