
import { useEffect, useState } from "react";

const API = "http://localhost:5000/api";

export default function AccidentDetection() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(null);
  const [location, setLocation] = useState(null);

  const user = JSON.parse(localStorage.getItem("cairUser") || "{}");
  const userId = user.id;

  useEffect(() => {
    async function loadContacts() {
      try {
        if (!userId) {
          throw new Error("Please login again.");
        }

        const response = await fetch(`${API}/contacts/${userId}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load contacts.");
        }

        setContacts(data.contacts || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadContacts();
  }, [userId]);

  useEffect(() => {
    if (countdown === null) return;

    if (countdown === 0) {
      setCountdown(null);
      alert(
        "Countdown finished. Please review the emergency and call your saved contact."
      );
      return;
    }

    const timer = setTimeout(
      () => setCountdown((value) => value - 1),
      1000
    );

    return () => clearTimeout(timer);
  }, [countdown]);

  function getLocation() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Location is not supported by this browser."));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) =>
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          }),
        () => reject(new Error("Please allow location access.")),
        { enableHighAccuracy: true, timeout: 15000 }
      );
    });
  }

  async function startEmergency(contact) {
    try {
      setError("");
      const coords = await getLocation();
      setLocation(coords);

      const response = await fetch(`${API}/emergency`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          name: contact.name,
          phone: contact.phone,
          ...coords,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create emergency request.");
      }

      // Start countdown only after request is saved successfully.
      setCountdown(10);
    } catch (err) {
      setError(err.message);
    }
  }

  function cancelCountdown() {
    setCountdown(null);
  }

  function callContact(phone) {
    window.location.href = `tel:${phone}`;
  }

  if (loading) return <p>Loading saved emergency contacts...</p>;

  return (
    <section style={{ maxWidth: 520, margin: "30px auto", padding: 20 }}>
      <h2>CAIR Emergency Alert</h2>
      <p>Contacts are loaded from your existing Profile emergency contacts.</p>

      {error && <p role="alert" style={{ color: "crimson" }}>{error}</p>}

      {countdown !== null && (
        <div role="alert" style={{ padding: 16, border: "1px solid #d33" }}>
          <h3>Emergency alert saved</h3>
          <p>Next step in {countdown} seconds.</p>
          <button onClick={cancelCountdown}>Cancel countdown</button>
          <p>Note: this countdown does not automatically place a call.</p>
        </div>
      )}

      {contacts.length === 0 ? (
        <p>No saved emergency contacts found. Add one in your Profile first.</p>
      ) : (
        contacts.map((contact) => (
          <div
            key={contact._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: 10,
              padding: 14,
              marginTop: 12,
            }}
          >
            <strong>{contact.name}</strong>
            <p>{contact.relation} · {contact.phone}</p>
            <button
              disabled={countdown !== null}
              onClick={() => startEmergency(contact)}
            >
              Start emergency alert
            </button>
            <button
              style={{ marginLeft: 8 }}
              onClick={() => callContact(contact.phone)}
            >
              Call contact
            </button>
          </div>
        ))
      )}

      {location && (
        <p>
          Location captured: {location.latitude.toFixed(5)},{" "}
          {location.longitude.toFixed(5)}
        </p>
      )}
    </section>
  );
}
