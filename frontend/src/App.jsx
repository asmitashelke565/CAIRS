import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminEmergency from "./pages/AdminEmergency";

import Landing from "./pages/landing";
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/Dashboard";
import SOS from "./pages/SOS";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Landing Page */}
                <Route path="/" element={<Landing />} />
                <Route
    path="/admin/emergency"
    element={<AdminEmergency />}
/>

                {/* Authentication */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Dashboard */}
                <Route path="/dashboard" element={<Dashboard />} />
                {/* SOS Emergency */}
                <Route path="/sos" element={<SOS />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;