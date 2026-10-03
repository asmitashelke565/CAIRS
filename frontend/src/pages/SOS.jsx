import React, { useState } from "react";

import {
  ArrowLeft,
  Ambulance,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

import "../styles/SOS.css";

function SOS() {
  const [location, setLocation] = useState(null);

  const [locationStatus, setLocationStatus] = useState(
    "Location not shared yet"
  );

  const [sending, setSending] = useState(false);

  const [message, setMessage] = useState("");

  // Get current location
  const getLocation = () => {
    setLocationStatus("Getting your location...");
    setMessage("");

    if (!navigator.geolocation) {
      setLocationStatus(
        "Geolocation is not supported by this browser."
      );
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        setLocation({
          latitude,
          longitude,
        });

        setLocationStatus("Location shared successfully");
      },
      (error) => {
        console.error(error);

        setLocationStatus(
          "Unable to get location. Please allow location access."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  // Send SOS
  const sendSOS = async () => {
    if (!location) {
      setMessage("Please get your location first.");
      return;
    }

    setSending(true);
    setMessage("");

    try {
      // Get logged-in CAIR user
      const storedUser = localStorage.getItem("cairUser");

      if (!storedUser) {
        setMessage("User information not found. Please login again.");
        setSending(false);
        return;
      }

      const user = JSON.parse(storedUser);

      console.log("CAIR User:", user);

      // Send SOS to backend
      const response = await fetch(
        "http://localhost:5000/api/emergency",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            userId: user._id || user.id,

            name:
              user.name ||
              user.fullName ||
              user.username ||
              "Unknown User",

            phone:
              user.phone ||
              user.mobile ||
              "",

            latitude: location.latitude,

            longitude: location.longitude,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to send SOS"
        );
      }

      console.log("Emergency created:", data.emergency);

      setMessage(
        "SOS sent successfully! Emergency services have been notified."
      );
    } catch (error) {
      console.error("SOS Error:", error);

      setMessage(
        "SOS could not be sent. Please check that the backend is running."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="sos-page">

      {/* Header */}
      <div className="sos-header">

        <button
          className="back-button"
          onClick={() => window.history.back()}
        >
          <ArrowLeft size={24} />
        </button>

        <div>
          <h1>Emergency SOS</h1>

          <p>
            Get immediate emergency assistance
          </p>
        </div>

      </div>

      {/* Emergency Call */}
      <div className="emergency-card">

        <div className="ambulance-icon">
          <Ambulance size={42} />
        </div>

        <h2>Need Emergency Help?</h2>

        <p>
          Contact emergency services immediately.
        </p>

        <a
          href="tel:112"
          className="call-button"
        >
          <Phone size={22} />

          Call Emergency 112
        </a>

      </div>

      {/* Location */}
      <div className="location-card">

        <div className="section-title">

          <MapPin size={25} />

          <h2>Emergency Location</h2>

        </div>

        <div className="location-status">

          {location ? (
            <>
              <CheckCircle size={20} />

              <div>

                <strong>
                  Location shared successfully
                </strong>

                <p>
                  Latitude:{" "}
                  {location.latitude.toFixed(6)}

                  <br />

                  Longitude:{" "}
                  {location.longitude.toFixed(6)}
                </p>

              </div>
            </>
          ) : (
            <span>
              {locationStatus}
            </span>
          )}

        </div>

        <button
          className="location-button"
          onClick={getLocation}
        >
          <MapPin size={20} />

          {location
            ? "Update My Location"
            : "Get My Location"}
        </button>

      </div>

      {/* SOS Action */}
      <div className="send-sos-card">

        <div className="section-title">

          <AlertTriangle size={25} />

          <h2>Emergency Alert</h2>

        </div>

        <p>
          Your current location will be shared with the
          CAIR emergency response system.
        </p>

        <button
          className="send-sos-button"
          onClick={sendSOS}
          disabled={!location || sending}
        >

          <Send size={22} />

          {sending
            ? "Sending SOS..."
            : "Send SOS"}

        </button>

        {message && (
          <div className="sos-message">
            {message}
          </div>
        )}

      </div>

      {/* Information */}
      <div className="info-card">

        <h2>
          Emergency Information
        </h2>

        <p>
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