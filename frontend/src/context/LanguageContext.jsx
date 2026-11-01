
import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

const translations = {
  English: {
    dashboard: "Dashboard",
    notifications: "Notification Settings",
    language: "Language",
    privacy: "Privacy & Security",
    about: "About CAIR",
    emergencyContacts: "Emergency Contacts",
    vehicleDetails: "Vehicle Details",
    locationPermission: "Location Permission",
    save: "Save Changes",
    back: "Back",
  },
  Marathi: {
    dashboard: "डॅशबोर्ड",
    notifications: "सूचना सेटिंग्ज",
    language: "भाषा",
    privacy: "गोपनीयता आणि सुरक्षा",
    about: "CAIR बद्दल",
    emergencyContacts: "आपत्कालीन संपर्क",
    vehicleDetails: "वाहनाची माहिती",
    locationPermission: "लोकेशन परवानगी",
    save: "बदल जतन करा",
    back: "मागे",
  },
  Hindi: {
    dashboard: "डैशबोर्ड",
    notifications: "सूचना सेटिंग्स",
    language: "भाषा",
    privacy: "गोपनीयता और सुरक्षा",
    about: "CAIR के बारे में",
    emergencyContacts: "आपातकालीन संपर्क",
    vehicleDetails: "वाहन की जानकारी",
    locationPermission: "लोकेशन की अनुमति",
    save: "बदलाव सहेजें",
    back: "वापस",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    () => localStorage.getItem("cair-language") || "English"
  );

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem("cair-language", newLanguage);
  };

  const t = (key) => translations[language]?.[key] || key;

  return (
    <LanguageContext.Provider
      value={{ language, changeLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
