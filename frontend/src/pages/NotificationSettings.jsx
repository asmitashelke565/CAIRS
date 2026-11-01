
import { useState } from "react";

function NotificationSettings() {
  const [settings, setSettings] = useState({
    accidentAlerts: true,
    smsAlerts: true,
    soundAlerts: true,
    riskAlerts: true,
  });

  const toggleSetting = (key) => {
    setSettings((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const items = [
    {
      key: "accidentAlerts",
      title: "Accident Alerts",
      description: "Receive accident alert preferences",
    },
    {
      key: "smsAlerts",
      title: "SMS Alerts",
      description: "Enable emergency SMS preferences",
    },
    {
      key: "soundAlerts",
      title: "Sound Alerts",
      description: "Enable sound alert preferences",
    },
    {
      key: "riskAlerts",
      title: "Road Risk Alerts",
      description: "Receive high-risk road alert preferences",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f8f7",
        padding: "30px 16px",
        fontFamily: "Arial, sans-serif",
        color: "#07506b",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "780px",
          margin: "0 auto",
        }}
      >
        <button
          onClick={() => window.history.back()}
          style={{
            background: "white",
            border: "1px solid #d7e7e9",
            borderRadius: "8px",
            padding: "10px 16px",
            cursor: "pointer",
            color: "#07506b",
          }}
        >
          ← Back
        </button>

        <h1 style={{ marginTop: "28px" }}>
          Notification Settings
        </h1>

        <p style={{ color: "#64748b", marginBottom: "25px" }}>
          Manage your CAIR notification preferences.
        </p>

        {items.map((item) => (
          <div
            key={item.key}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              background: "white",
              border: "1px solid #d7e7e9",
              borderRadius: "12px",
              padding: "20px",
              marginBottom: "14px",
            }}
          >
            <div>
              <h3 style={{ margin: "0 0 8px", fontSize: "17px" }}>
                {item.title}
              </h3>

              <p
                style={{
                  margin: 0,
                  color: "#64748b",
                  fontSize: "14px",
                }}
              >
                {item.description}
              </p>
            </div>

            <button
              type="button"
              aria-pressed={settings[item.key]}
              onClick={() => toggleSetting(item.key)}
              style={{
                minWidth: "72px",
                padding: "10px 14px",
                border: "none",
                borderRadius: "22px",
                cursor: "pointer",
                color: "white",
                fontWeight: "bold",
                background: settings[item.key]
                  ? "#07856b"
                  : "#84919b",
              }}
            >
              {settings[item.key] ? "ON" : "OFF"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NotificationSettings;
