function Dashboard() {
    const user = JSON.parse(localStorage.getItem("cairUser"));

    return (
        <div style={{ padding: "40px" }}>
            <h1>CAIR Dashboard 🚨</h1>

            <h2>Welcome, {user?.name || "User"}!</h2>

            <p>
                CAIR AI & IoT Based Climate Resilient Rescue System
            </p>

            <hr />

            <h3>Emergency Response Dashboard</h3>

            <p>Active Emergencies: 0</p>
            <p>High Risk Zones: 0</p>
            <p>Available Hospitals: 0</p>
            <p>Available Ambulances: 0</p>
        </div>
    );
}

export default Dashboard;