
import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const quickAccess = [
    {
      title: "Emergency SOS",
      description: "Access emergency assistance.",
      icon: "🚨",
      path: "/sos",
      emergency: true,
    },
    {
      title: "Family Dashboard",
      description: "View accident alerts, location and allotted hospital details.",
      icon: "👨‍👩‍👧‍👦",
      path: "/family-dashboard",
      family: true,
    },
    {
      title: "Risk Map",
      description: "View the road risk map.",
      icon: "🗺️",
      path: "/risk-map",
    },
    {
      title: "Risk Prediction",
      description: "Check the risk prediction page.",
      icon: "🌦️",
      path: "/risk-prediction",
    },
    {
      title: "Hospitals",
      description: "Access hospital information.",
      icon: "🏥",
      path: "/hospitals",
    },
    {
      title: "Emergency Contacts",
      description: "Access emergency contacts.",
      icon: "📞",
      path: "/emergency-contacts",
    },
    {
      title: "Vehicle Details",
      description: "View your vehicle information.",
      icon: "🚗",
      path: "/vehicle-details",
    },
    {
      title: "My Profile",
      description: "View your profile.",
      icon: "👤",
      path: "/profile",
    },
  ];

  const settingsOptions = [
    {
      title: "Notifications",
      description: "Manage notification preferences.",
      icon: "🔔",
      path: "/notification-settings",
    },
    {
      title: "Language",
      description: "Choose your preferred language.",
      icon: "🌐",
      path: "/language-settings",
    },
    {
      title: "Privacy & Security",
      description: "Manage privacy and security preferences.",
      icon: "🔒",
      path: "/privacy-security",
    },
    {
      title: "About CAIR",
      description: "Learn more about the CAIR project.",
      icon: "ℹ️",
      path: "/about-cair",
    },
  ];

  const renderCards = (items) =>
    items.map((item) => (
      <Link
        to={item.path}
        className={`dashboard-card ${
          item.emergency ? "emergency-card" : ""
        } ${item.family ? "family-card" : ""}`}
        key={item.path}
      >
        <span className="dashboard-icon">{item.icon}</span>

        <h3>{item.title}</h3>

        <p>{item.description}</p>

        <span className="dashboard-open-link">
          Open →
        </span>
      </Link>
    ));

  return (
    <div className="dashboard-page">

      <header className="dashboard-header">
        <div className="dashboard-brand">
          <h1>CAIR</h1>
          <p>Connected Accident Intelligence and Rescue System</p>
        </div>

        <Link to="/" className="dashboard-home-link">
          Home
        </Link>
      </header>

      <main className="dashboard-container">

        <section className="dashboard-welcome">
          <h2>Welcome to CAIR Dashboard</h2>
          <p>
            Manage your safety tools, monitor accident information,
            access emergency assistance and customize your settings.
          </p>
        </section>

        <section className="dashboard-section">
          <h2>Quick Access</h2>

          <div className="dashboard-grid">
            {renderCards(quickAccess)}
          </div>
        </section>

        <section className="dashboard-section">
          <h2>Settings</h2>

          <div className="dashboard-grid">
            {renderCards(settingsOptions)}
          </div>
        </section>

        <footer className="dashboard-footer">
          <p>
            CAIR — Connected Accident Intelligence and Rescue System
          </p>
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
