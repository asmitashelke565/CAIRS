import { BrowserRouter, Routes, Route } from "react-router-dom";

import { LanguageProvider } from "./context/LanguageContext";

import AccidentDetection from "./components/AccidentDetection";
import HospitalEmergencyDashboard from "./pages/HospitalEmergencyDashboard";

import Landing from "./pages/landing";
import Login from "./pages/login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SOS from "./pages/SOS";
import RiskMap from "./pages/RiskMap";
import RiskPrediction from "./pages/RiskPrediction";
import Profile from "./pages/Profile";
import Hospital from "./pages/Hospital";
import AdminEmergency from "./pages/AdminEmergency";
import VehicleDetails from "./pages/VehicleDetails";
import EmergencyContacts from "./pages/EmergencyContacts";

// Settings pages
import NotificationSettings from "./pages/NotificationSettings";
import LanguageSettings from "./pages/LanguageSettings";
import PrivacySecurity from "./pages/PrivacySecurity";
import AboutCAIR from "./pages/AboutCAIR";

function App() {
    return (
        <LanguageProvider>
            <BrowserRouter>
                <Routes>

                    {/* Main pages */}
                    <Route path="/" element={<Landing />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/dashboard" element={<Dashboard />} />

                    {/* Accident Detection */}
                    <Route
                        path="/accident-detection"
                        element={<AccidentDetection />}
                    />

                    {/* Emergency and Safety */}
                    <Route path="/sos" element={<SOS />} />
                    <Route path="/risk-map" element={<RiskMap />} />
                    <Route
                        path="/risk-prediction"
                        element={<RiskPrediction />}
                    />
                    <Route
                        path="/emergency-contacts"
                        element={<EmergencyContacts />}
                    />

                    {/* User and Vehicle */}
                    <Route path="/profile" element={<Profile />} />
                    <Route
                        path="/vehicle-details"
                        element={<VehicleDetails />}
                    />

                    {/* Hospital and Admin */}
                    <Route path="/hospitals" element={<Hospital />} />
                    <Route
                        path="/hospital-emergency"
                        element={<HospitalEmergencyDashboard />}
                    />
                    <Route
                        path="/admin/emergency"
                        element={<AdminEmergency />}
                    />

                    {/* Settings */}
                    <Route
                        path="/notification-settings"
                        element={<NotificationSettings />}
                    />
                    <Route
                        path="/language-settings"
                        element={<LanguageSettings />}
                    />
                    <Route
                        path="/privacy-security"
                        element={<PrivacySecurity />}
                    />
                    <Route
                        path="/about-cair"
                        element={<AboutCAIR />}
                    />

                </Routes>
            </BrowserRouter>
        </LanguageProvider>
    );
}

export default App;