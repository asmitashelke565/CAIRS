
function AboutCAIR() {
  return (
    <div style={styles.page}>
      <button style={styles.back} onClick={() => window.history.back()}>
        ← Back
      </button>

      <div style={styles.hero}>
        <div style={styles.logo}>CAIR</div>
        <h1>About CAIR</h1>
        <p>AI & IoT Based Climate Resilient Rescue System</p>
      </div>

      <section style={styles.card}>
        <h2>Our Project</h2>
        <p>
          CAIR aims to support road safety and emergency response by combining
          sensor data, climate-related information, road-risk analysis, and
          emergency resource information.
        </p>
      </section>

      <section style={styles.card}>
        <h2>Key Features</h2>
        <ul style={styles.list}>
          <li>Sensor-based monitoring using ESP32 and compatible sensors</li>
          <li>Road-risk information and risk prediction</li>
          <li>Emergency SOS and contact management</li>
          <li>Hospital information and emergency response support</li>
          <li>Climate-aware road safety monitoring</li>
        </ul>
      </section>

      <section style={styles.card}>
        <h2>Technology Stack</h2>
        <div style={styles.tags}>
          {["React", "Node.js", "Express", "MongoDB", "ESP32", "IoT", "AI/ML"].map(
            (technology) => (
              <span key={technology} style={styles.tag}>
                {technology}
              </span>
            )
          )}
        </div>
      </section>

      <p style={styles.footer}>CAIR Project · Version 1.0</p>
    </div>
  );
}

const styles = {
  page: {
    maxWidth: 800,
    margin: "35px auto",
    padding: 24,
    fontFamily: "Arial, sans-serif",
    color: "#07506b",
    lineHeight: 1.7,
  },
  back: {
    padding: "9px 15px",
    border: "1px solid #dbe5e7",
    borderRadius: 8,
    background: "#fff",
    cursor: "pointer",
  },
  hero: {
    textAlign: "center",
    padding: "35px 10px",
  },
  logo: {
    display: "inline-block",
    padding: "14px 22px",
    borderRadius: 14,
    background: "#07506b",
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    letterSpacing: 3,
  },
  card: {
    padding: 22,
    marginBottom: 18,
    background: "#fff",
    border: "1px solid #dbe5e7",
    borderRadius: 12,
  },
  list: {
    paddingLeft: 22,
  },
  tags: {
    display: "flex",
    flexWrap: "wrap",
    gap: 10,
  },
  tag: {
    padding: "7px 12px",
    background: "#e6fffa",
    borderRadius: 18,
    fontSize: 14,
  },
  footer: {
    textAlign: "center",
    color: "#64748b",
    marginTop: 25,
  },
};

export default AboutCAIR;
