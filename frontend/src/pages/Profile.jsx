import React from "react";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Shield,
  LogOut,
  Home,
  Map,
  Siren,
} from "lucide-react";

import "../styles/Profile.css";

function Profile() {
  const storedUser = localStorage.getItem("cairUser");
  const user = storedUser ? JSON.parse(storedUser) : {};

  const logout = () => {
    localStorage.removeItem("cairToken");
    localStorage.removeItem("cairUser");
    window.location.href = "/login";
  };

  return (
    <div className="profile-page">

      {/* Header */}
      <div className="profile-header">
        <button
          className="profile-back-button"
          onClick={() => window.history.back()}
        >
          <ArrowLeft size={22} />
        </button>

        <div>
          <h1>My Profile</h1>
          <p>CAIR Account Information</p>
        </div>
      </div>

      {/* Profile Card */}
      <div className="profile-card">

        <div className="profile-avatar">
          <User size={42} />
        </div>

        <h2>
          {user.name || user.fullName || user.username || "CAIR User"}
        </h2>

        <p>Registered User</p>

      </div>

      {/* User Information */}
      <div className="profile-info-card">

        <h2>Personal Information</h2>

        <div className="profile-info-item">
          <div className="profile-info-icon">
            <User size={20} />
          </div>

          <div>
            <span>Name</span>
            <strong>
              {user.name || user.fullName || user.username || "Not available"}
            </strong>
          </div>
        </div>

        <div className="profile-info-item">
          <div className="profile-info-icon">
            <Mail size={20} />
          </div>

          <div>
            <span>Email</span>
            <strong>
              {user.email || "Not available"}
            </strong>
          </div>
        </div>

        <div className="profile-info-item">
          <div className="profile-info-icon">
            <Phone size={20} />
          </div>

          <div>
            <span>Phone</span>
            <strong>
              {user.phone || user.mobile || "Not available"}
            </strong>
          </div>
        </div>

        <div className="profile-info-item">
          <div className="profile-info-icon">
            <Shield size={20} />
          </div>

          <div>
            <span>Account Status</span>
            <strong>Active</strong>
          </div>
        </div>

      </div>

      {/* Logout */}
      <button className="logout-button" onClick={logout}>
        <LogOut size={20} />
        Logout
      </button>

      {/* Bottom Navigation */}
      <div className="bottom-navigation">

        <button onClick={() => (window.location.href = "/dashboard")}>
          <Home size={20} />
          <span>Home</span>
        </button>

        <button onClick={() => (window.location.href = "/risk-map")}>
          <Map size={20} />
          <span>Risk Map</span>
        </button>

        <button onClick={() => (window.location.href = "/sos")}>
          <Siren size={20} />
          <span>Emergency</span>
        </button>

        <button className="active">
          <User size={20} />
          <span>Profile</span>
        </button>

      </div>

    </div>
  );
}

export default Profile;