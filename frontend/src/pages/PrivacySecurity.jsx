
import { useState } from "react";

function PrivacySecurity() {
  const [settings, setSettings] = useState(() => ({
    location: localStorage.getItem("cair-location-sharing") !== "false",
    activity: localStorage.getItem("cair-activity-saving") === "true",
  }));

  const updateSetting = (key) => {
    setSettings((previous) => {
      const updated = { ...previous, [key]: !previous[key] };

      if (key === "location") {
        localStorage.setItem("cair-location-sharing", String(updated[key]));
      }

      if (key === "activity") {
        localStorage.setItem("cair-activity-saving", String(updated[key]));
      }

      return updated;
    });
  };

  const options = [
    {
      key: "location",
      title: "Location Sharing Preference",
      description:
        "Save whether you prefer location sharing to be enabled in CAIR.",
    },
    {
      key: "activity",
      title: "Activity Preferences",
      description:
        "Save your preference for activity-history storage on this device.",
    },
  ];

  return (
    <div style={styles.page}>
      <button style={styles.back} onClick={() => window.history.back()}>
        ← Back
      </button>

      <h1>Privacy & Security</h1>
      <p>Manage your CAIR privacy preferences.</p>

      {options.map((option) => (
        <section key={option.key} style={styles.card}>
          <div>
            <h3>{option.title}</h3>
            <p>{option.description}</p>
          </div>

          <button
            onClick={() => updateSetting(option.key)}
            aria-pressed={settings[option.key]}
            style={{
              ...styles.toggle,
              background: settings[option.key] ? "#07856b" : "#64748b",
            }}
          >
            {settings[option.key] ? "ON" : "OFF"}
          </button>
        </section>
      ))}

      <section style={styles.card}>
        <div>
          <h3>Account Security</h3>
          <p>
            Use the existing CAIR account and authentication pages to manage
            login credentials.
          </p>
        </div>
      </section>

      <p style={styles.note}>
        These switches save preferences only. They do not change GPS hardware
        access, server permissions, or account security by themselves.
      </p>
    </div>
  );
}

const styles = {
  page: {
    maxWidth: 760,
    margin: "35px auto",
    padding: 24,
    fontFamily: "Arial, sans-serif",
    color: "#07506b",
  },
  back: {
    padding: "9px 15px",
    border: "1px solid #dbe5e7",
    borderRadius: 8,
    background: "#fff",
    cursor: "pointer",
  },
  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 18,
    padding: 20,
    marginTop: 16,
    background: "#fff",
    border: "1px solid #dbe5e7",
    borderRadius: 12,
  },
  toggle: {
    minWidth: 68,
    padding: "10px 13px",
    border: 0,
    borderRadius: 22,
    color: "#fff",
    cursor: "pointer",
  },
  note: {
    marginTop: 20,
    color: "#64748b",
    lineHeight: 1.6,
  },
};

export default PrivacySecurity;
