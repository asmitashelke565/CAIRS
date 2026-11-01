
import { useLanguage } from "../context/LanguageContext";

function LanguageSettings() {
  const { language, changeLanguage } = useLanguage();

  const languages = [
    { value: "English", label: "English", native: "English" },
    { value: "Marathi", label: "Marathi", native: "मराठी" },
    { value: "Hindi", label: "Hindi", native: "हिन्दी" },
  ];

  return (
    <div style={styles.page}>
      <button style={styles.back} onClick={() => window.history.back()}>
        ← Back
      </button>

      <h1>Language Settings</h1>
      <p>Choose your preferred language for CAIR.</p>

      {languages.map((item) => (
        <button
          key={item.value}
          onClick={() => changeLanguage(item.value)}
          style={{
            ...styles.option,
            borderColor: language === item.value ? "#0d9488" : "#dbe5e7",
            background: language === item.value ? "#e6fffa" : "#fff",
          }}
        >
          <span>
            <strong>{item.native}</strong>
            <small style={{ display: "block", marginTop: 5 }}>
              {item.label}
            </small>
          </span>

          <span>
            {language === item.value ? "✓ Selected" : "Select"}
          </span>
        </button>
      ))}

      <p style={styles.note}>
        Your language preference is saved on this device.
        Other pages must use the translation system to change their text.
      </p>
    </div>
  );
}

const styles = {
  page: {
    maxWidth: 720,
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
  option: {
    width: "100%",
    padding: 18,
    marginTop: 14,
    border: "2px solid",
    borderRadius: 12,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    textAlign: "left",
    cursor: "pointer",
    color: "#07506b",
  },
  note: {
    marginTop: 22,
    color: "#64748b",
    lineHeight: 1.6,
  },
};

export default LanguageSettings;
