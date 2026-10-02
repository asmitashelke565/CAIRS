import { useEffect, useState } from "react";
import {
    AlertTriangle,
    MapPin,
    Phone,
    RefreshCw,
    CheckCircle,
} from "lucide-react";

function AdminEmergency() {
    const [emergencies, setEmergencies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchEmergencies = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                "http://localhost:5000/api/emergency"
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to fetch emergencies"
                );
            }

            setEmergencies(data.emergencies || []);
        } catch (err) {
            console.error("Emergency fetch error:", err);
            setError("Unable to load emergency requests.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmergencies();
    }, []);

    const openLocation = (latitude, longitude) => {
        window.open(
            `https://www.google.com/maps?q=${latitude},${longitude}`,
            "_blank"
        );
    };

    const resolveEmergency = async (id) => {
        try {
            const response = await fetch(
                `http://localhost:5000/api/emergency/${id}/resolve`,
                {
                    method: "PATCH",
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to resolve emergency"
                );
            }

            alert("Emergency resolved successfully ✅");

            fetchEmergencies();
        } catch (error) {
            console.error("Resolve emergency error:", error);
            alert("Failed to resolve emergency ❌");
        }
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#f5f7fb",
                padding: "24px",
                boxSizing: "border-box",
                fontFamily: "Arial, sans-serif",
            }}
        >
            {/* Header */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "15px",
                    marginBottom: "25px",
                }}
            >
                <div>
                    <h1
                        style={{
                            margin: 0,
                            color: "#111827",
                            fontSize: "28px",
                        }}
                    >
                        Emergency Alerts
                    </h1>

                    <p
                        style={{
                            marginTop: "7px",
                            color: "#6b7280",
                        }}
                    >
                        Monitor emergency requests from CAIR users
                    </p>
                </div>

                <button
                    onClick={fetchEmergencies}
                    style={{
                        border: "none",
                        background: "#111827",
                        color: "white",
                        padding: "11px 15px",
                        borderRadius: "10px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                    }}
                >
                    <RefreshCw size={17} />
                    Refresh
                </button>
            </div>

            {/* Summary */}
            <div
                style={{
                    background: "white",
                    borderRadius: "16px",
                    padding: "20px",
                    marginBottom: "20px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
                    display: "flex",
                    alignItems: "center",
                    gap: "15px",
                }}
            >
                <div
                    style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "12px",
                        background: "#fee2e2",
                        color: "#dc2626",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <AlertTriangle size={25} />
                </div>

                <div>
                    <strong
                        style={{
                            fontSize: "24px",
                            color: "#111827",
                        }}
                    >
                        {emergencies.length}
                    </strong>

                    <div
                        style={{
                            color: "#6b7280",
                            fontSize: "14px",
                        }}
                    >
                        Emergency Requests
                    </div>
                </div>
            </div>

            {/* Loading */}
            {loading && (
                <div
                    style={{
                        background: "white",
                        borderRadius: "16px",
                        padding: "30px",
                        textAlign: "center",
                    }}
                >
                    Loading emergency requests...
                </div>
            )}

            {/* Error */}
            {!loading && error && (
                <div
                    style={{
                        background: "#fef2f2",
                        color: "#991b1b",
                        borderRadius: "16px",
                        padding: "20px",
                    }}
                >
                    {error}
                </div>
            )}

            {/* Empty */}
            {!loading &&
                !error &&
                emergencies.length === 0 && (
                    <div
                        style={{
                            background: "white",
                            borderRadius: "16px",
                            padding: "40px 20px",
                            textAlign: "center",
                        }}
                    >
                        <CheckCircle
                            size={40}
                            style={{ marginBottom: "10px" }}
                        />

                        <h3>No Emergency Requests</h3>

                        <p
                            style={{
                                color: "#6b7280",
                            }}
                        >
                            There are currently no emergency requests.
                        </p>
                    </div>
                )}

            {/* Emergency List */}
            {!loading &&
                !error &&
                emergencies.map((emergency) => (
                    <div
                        key={emergency._id}
                        style={{
                            background: "white",
                            borderRadius: "18px",
                            padding: "20px",
                            marginBottom: "16px",
                            boxShadow:
                                "0 2px 10px rgba(0,0,0,0.06)",
                            borderLeft:
                                emergency.status === "ACTIVE"
                                    ? "5px solid #dc2626"
                                    : "5px solid #16a34a",
                        }}
                    >
                        {/* Top */}
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: "10px",
                                marginBottom: "15px",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                }}
                            >
                                <AlertTriangle
                                    size={22}
                                    color="#dc2626"
                                />

                                <strong
                                    style={{
                                        fontSize: "18px",
                                    }}
                                >
                                    {emergency.name || "Unknown User"}
                                </strong>
                            </div>

                            <span
                                style={{
                                    background:
                                        emergency.status === "ACTIVE"
                                            ? "#fee2e2"
                                            : "#dcfce7",
                                    color:
                                        emergency.status === "ACTIVE"
                                            ? "#b91c1c"
                                            : "#166534",
                                    padding: "6px 10px",
                                    borderRadius: "20px",
                                    fontSize: "12px",
                                    fontWeight: "bold",
                                }}
                            >
                                {emergency.status}
                            </span>
                        </div>

                        {/* Phone */}
                        {emergency.phone && (
                            <p
                                style={{
                                    margin: "8px 0",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    color: "#4b5563",
                                }}
                            >
                                <Phone size={17} />
                                {emergency.phone}
                            </p>
                        )}

                        {/* Location */}
                        <p
                            style={{
                                margin: "8px 0",
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                color: "#4b5563",
                            }}
                        >
                            <MapPin size={17} />
                            {emergency.latitude}, {emergency.longitude}
                        </p>

                        {/* Time */}
                        {emergency.createdAt && (
                            <p
                                style={{
                                    color: "#6b7280",
                                    fontSize: "13px",
                                    margin: "10px 0",
                                }}
                            >
                                {new Date(
                                    emergency.createdAt
                                ).toLocaleString()}
                            </p>
                        )}

                        {/* View Location */}
                        <button
                            onClick={() =>
                                openLocation(
                                    emergency.latitude,
                                    emergency.longitude
                                )
                            }
                            style={{
                                width: "100%",
                                border: "none",
                                background: "#111827",
                                color: "white",
                                padding: "12px",
                                borderRadius: "10px",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "8px",
                                marginTop: "12px",
                            }}
                        >
                            <MapPin size={18} />
                            View Location
                        </button>

                        {/* Resolve Emergency */}
                        {emergency.status === "ACTIVE" && (
                            <button
                                onClick={() =>
                                    resolveEmergency(emergency._id)
                                }
                                style={{
                                    width: "100%",
                                    border: "none",
                                    background: "#16a34a",
                                    color: "white",
                                    padding: "12px",
                                    borderRadius: "10px",
                                    cursor: "pointer",
                                    marginTop: "10px",
                                    fontWeight: "bold",
                                }}
                            >
                                ✓ Resolve Emergency
                            </button>
                        )}
                    </div>
                ))}
        </div>
    );
}

export default AdminEmergency;