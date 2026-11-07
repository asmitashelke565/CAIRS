
import React, { useEffect, useState } from "react";

import {
  ArrowLeft,
  MapPin,
  Navigation,
  Home,
  Map,
  Siren,
  User,
  AlertTriangle,
  Info
} from "lucide-react";

import "../styles/RiskMap.css";

function RiskMap() {
  const [location, setLocation] = useState(null);
  const [riskLevel] = useState(null);
  const [riskAreas] = useState([]);

  // Load saved GPS location
  useEffect(() => {
    const savedLocation = localStorage.getItem("cairLocation");

    if (savedLocation) {
      try {
        const parsedLocation = JSON.parse(savedLocation);

        if (
          Number.isFinite(Number(parsedLocation.latitude)) &&
          Number.isFinite(Number(parsedLocation.longitude))
        ) {
          setLocation({
            ...parsedLocation,
            latitude: Number(parsedLocation.latitude),
            longitude: Number(parsedLocation.longitude)
          });
        }
      } catch (error) {
        console.error("Location data error:", error);
      }
    }
  }, []);

  // Open current location in Google Maps
  const handleNavigation = () => {
    if (!location) {
      alert(
        "Actual location not available. Please allow location access from Profile."
      );
      return;
    }

    window.open(
      `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // Get risk color
  const getRiskClass = (level) => {
    switch (level) {
      case "LOW":
        return "low";
      case "MEDIUM":
        return "medium";
      case "HIGH":
        return "high";
      default:
        return "unknown";
    }
  };

  return (
    <div className="risk-map-page">

      {/* Header */}
      <div className="risk-map-header">

        <button
          className="risk-back-button"
          onClick={() => window.history.back()}
          aria-label="Go back"
        >
          <ArrowLeft size={22} />
        </button>

        <div>
          <h1>CAIR Risk Map</h1>
          <p>Area Risk Monitoring</p>
        </div>

      </div>

      {/* Map */}
      <div className="map-card">

        {location ? (

          <div className="real-map-container">

            <iframe
              title="Your Actual Location"
              className="real-map"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                location.longitude - 0.015
              },${
                location.latitude - 0.015
              },${
                location.longitude + 0.015
              },${
                location.latitude + 0.015
              }&layer=mapnik&marker=${
                location.latitude
              },${
                location.longitude
              }`}
              loading="lazy"
            />

            <div className="actual-location-badge">
              <MapPin size={16} />
              Your Actual Location
            </div>

          </div>

        ) : (

          <div className="map-unavailable">

            <MapPin size={45} />

            <h3>Location Not Available</h3>

            <p>
              Please enable location permission
              from your Profile settings.
            </p>

          </div>

        )}

        {/* Map Legend */}
        <div className="map-legend">

          <div>
            <span className="legend-dot low"></span>
            Low Risk
          </div>

          <div>
            <span className="legend-dot medium"></span>
            Medium Risk
          </div>

          <div>
            <span className="legend-dot high"></span>
            High Risk
          </div>

        </div>

      </div>

      {/* Current Location */}
      <div className="location-info-card">

        <div className="location-icon">
          <MapPin size={24} />
        </div>

        <div className="location-details">

          <h3>Current Location</h3>

          {location ? (

            <>
              <p>
                Latitude: {location.latitude.toFixed(6)}
              </p>

              <p>
                Longitude: {location.longitude.toFixed(6)}
              </p>

              {location.accuracy && (
                <p>
                  Accuracy: {Math.round(location.accuracy)} meters
                </p>
              )}
            </>

          ) : (

            <p>Location not available</p>

          )}

        </div>

        <button
          className="navigate-button"
          onClick={handleNavigation}
          aria-label="Open location in Google Maps"
        >
          <Navigation size={20} />
        </button>

      </div>

      {/* Current Risk Level */}
      <div
        className={`risk-level-card ${getRiskClass(riskLevel)}`}
      >

        <div>
          <p>Current Risk Level</p>

          <h2>
            {riskLevel || "DATA NOT AVAILABLE"}
          </h2>

          <small>
            {riskLevel
              ? "Based on available risk information"
              : "Verified area risk data is not available yet"}
          </small>
        </div>

        <div className="risk-warning">
          {riskLevel ? (
            <AlertTriangle size={32} />
          ) : (
            <Info size={32} />
          )}
        </div>

      </div>

      {/* Risk Areas */}
      <div className="risk-area-card">

        <h2>Risk Areas</h2>

        {riskAreas.length > 0 ? (

          riskAreas.map((area, index) => (

            <div className="risk-area-item" key={area.id || index}>

              <span
                className={`area-dot ${getRiskClass(area.riskLevel)}`}
              ></span>

              <div>
                <strong>{area.name}</strong>
                <p>{area.description}</p>
                <small>
                  Risk Level: {area.riskLevel}
                </small>
              </div>

            </div>

          ))

        ) : (

          <div className="no-risk-data">
            <Info size={22} />

            <p>
              No verified risk area information available.
              Risk information will appear when actual
              accident and area data is connected.
            </p>
          </div>

        )}

      </div>

      {/* Bottom Navigation */}
      <div className="bottom-navigation">

        <button
          onClick={() => (window.location.href = "/dashboard")}
        >
          <Home size={20} />
          <span>Home</span>
        </button>

        <button className="active">
          <Map size={20} />
          <span>Risk Map</span>
        </button>

        <button
          onClick={() => (window.location.href = "/sos")}
        >
          <Siren size={20} />
          <span>Emergency</span>
        </button>

        <button
          onClick={() => (window.location.href = "/profile")}
        >
          <User size={20} />
          <span>Profile</span>
        </button>

      </div>

    </div>
  );
}

export default RiskMap;
