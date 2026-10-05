import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  MapPin,
  Navigation,
  Home,
  Map,
  Siren,
  User,
} from "lucide-react";

import "../styles/RiskMap.css";

function RiskMap() {
  const [location, setLocation] = useState(null);

  useEffect(() => {
    const savedLocation = localStorage.getItem("cairLocation");

    if (savedLocation) {
      try {
        const parsedLocation = JSON.parse(savedLocation);

        if (
          parsedLocation.latitude !== undefined &&
          parsedLocation.longitude !== undefined
        ) {
          setLocation(parsedLocation);
        }
      } catch (error) {
        console.error("Location data error:", error);
      }
    }
  }, []);

  const handleNavigation = () => {
    if (!location) {
      alert(
        "Actual location not available. Please go to Profile → Location Permission and allow location access."
      );
      return;
    }

    window.open(
      `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`,
      "_blank"
    );
  };

  return (
    <div className="risk-map-page">

      {/* Header */}
      <div className="risk-map-header">

        <button
          className="risk-back-button"
          onClick={() => window.history.back()}
        >
          <ArrowLeft size={22} />
        </button>

        <div>
          <h1>CAIR Risk Map</h1>
          <p>Real-time area risk monitoring</p>
        </div>

      </div>


      {/* Map */}
      <div className="map-card">

        {location ? (

          <div className="real-map-container">

            <iframe
              title="Your Actual Location"
              className="real-map"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${location.longitude - 0.015},${location.latitude - 0.015},${location.longitude + 0.015},${location.latitude + 0.015}&layer=mapnik&marker=${location.latitude},${location.longitude}`}
            />

            <div className="actual-location-badge">
              <MapPin size={16} />
              Your Actual Location
            </div>

          </div>

        ) : (

          <div className="fake-map">

            <div className="risk-marker high marker-1">📍</div>
            <div className="risk-marker high marker-2">📍</div>

            <div className="risk-marker medium marker-3">📍</div>
            <div className="risk-marker medium marker-4">📍</div>

            <div className="risk-marker low marker-5">📍</div>
            <div className="risk-marker low marker-6">📍</div>

            {/* Current Location */}
            <div className="current-location">
              <div className="location-pulse"></div>
              <div className="location-dot"></div>
            </div>

            <div className="map-city">Pune</div>

          </div>

        )}


        {/* Legend */}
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
                Latitude: {location.latitude}
              </p>

              <p>
                Longitude: {location.longitude}
              </p>

              {location.accuracy && (
                <p>
                  Accuracy: {Math.round(location.accuracy)} meters
                </p>
              )}
            </>
          ) : (
            <p>
              Location not available
            </p>
          )}

        </div>

        <button
          className="navigate-button"
          onClick={handleNavigation}
        >
          <Navigation size={18} />
        </button>

      </div>


      {/* Risk Level */}
      <div className="risk-level-card">

        <div>
          <p>Current Risk Level</p>
          <h2>HIGH</h2>
        </div>

        <div className="risk-warning">
          ⚠️
        </div>

      </div>


      {/* Risk Areas */}
      <div className="risk-area-card">

        <h2>High Risk Areas</h2>

        <div className="risk-area-item">

          <span className="area-dot high"></span>

          <div>
            <strong>Heavy Traffic Zone</strong>
            <p>High vehicle congestion</p>
          </div>

        </div>


        <div className="risk-area-item">

          <span className="area-dot high"></span>

          <div>
            <strong>Flood Prone Area</strong>
            <p>Weather risk detected</p>
          </div>

        </div>


        <div className="risk-area-item">

          <span className="area-dot medium"></span>

          <div>
            <strong>Accident Prone Road</strong>
            <p>Moderate accident risk</p>
          </div>

        </div>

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