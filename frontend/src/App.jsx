import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/landing";
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/Dashboard";
import SOS from "./pages/SOS";
import RiskMap from "./pages/RiskMap";
import RiskPrediction from "./pages/RiskPrediction";
import Profile from "./pages/Profile";
import Hospital from "./pages/Hospital";
import AdminEmergency from "./pages/AdminEmergency";
import VehicleDetails from "./pages/VehicleDetails";
import EmergencyContacts from "./pages/EmergencyContacts";

function App() {
    return (
        <BrowserRouter>

            <Routes>

                {/* Landing */}
                <Route
                    path="/"
                    element={<Landing />}
                />

                {/* Authentication */}
                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* Dashboard */}
                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

                {/* Emergency */}
                <Route
                    path="/sos"
                    element={<SOS />}
                />

                {/* Risk Map */}
                <Route
                    path="/risk-map"
                    element={<RiskMap />}
                />

                {/* Road Risk Prediction */}
                <Route
                    path="/risk-prediction"
                    element={<RiskPrediction />}
                />

                {/* Profile */}
                <Route
                    path="/profile"
                    element={<Profile />}
                />

                {/* Hospitals */}
                <Route
                    path="/hospitals"
                    element={<Hospital />}
                />
                <Route
    path="/vehicle-details"
    element={<VehicleDetails />}
/>
<Route
    path="/emergency-contacts"
    element={<EmergencyContacts />}
/>
                {/* Admin Emergency */}
                <Route
                    path="/admin/emergency"
                    element={<AdminEmergency />}
                />

            </Routes>
            

        </BrowserRouter>
    );
}

export default App;