import React, { useState } from "react";
import {
  ArrowLeft,
  AlertTriangle,
  CloudRain,
  Car,
  MapPin,
} from "lucide-react";

import "../styles/RiskPrediction.css";

function RiskPrediction() {
  const [risk, setRisk] = useState(null);

  const checkRisk = () => {
    // Demo risk prediction
    const risks = ["LOW", "MEDIUM", "HIGH"];
    const randomRisk = risks[Math.floor(Math.random() * risks.length)];

    setRisk(randomRisk);
  };

  return (
    <div className="risk-prediction-page">

      {/* Header */}
      <div className="prediction-header">
        <button
          className="prediction-back"
          onClick={() => window.history.back()}
        >
          <ArrowLeft size={22} />
        </button>

        <div>
          <h1>Road Risk Prediction</h1>
          <p>AI-based road safety assessment</p>
        </div>
      </div>

      {/* Location */}
      <div className="prediction-location-card">
        <MapPin size={22} />
        <div>
          <span>Current Area</span>
          <strong>Pune, Maharashtra</strong>
        </div>
      </div>

      {/* Risk Factors */}
      <div className="risk-factors-card">
        <h2>Risk Factors</h2>

        <div className="risk-factor">
          <div className="factor-icon">
            <CloudRain size={22} />
          </div>

          <div>
            <strong>Weather Condition</strong>
            <p>Rainfall may affect road safety</p>
          </div>
        </div>

        <div className="risk-factor">
          <div className="factor-icon">
            <Car size={22} />
          </div>

          <div>
            <strong>Traffic Condition</strong>
            <p>Vehicle congestion detected</p>
          </div>
        </div>

        <div className="risk-factor">
          <div className="factor-icon">
            <AlertTriangle size={22} />
          </div>

          <div>
            <strong>Road Condition</strong>
            <p>Potential accident-prone area</p>
          </div>
        </div>
      </div>

      {/* Check Button */}
      <button className="check-risk-button" onClick={checkRisk}>
        Check Road Risk
      </button>

      {/* Result */}
      {risk && (
        <div className={`prediction-result ${risk.toLowerCase()}`}>
          <AlertTriangle size={32} />

          <div>
            <span>Predicted Risk Level</span>
            <h2>{risk}</h2>
          </div>
        </div>
      )}

      {/* Information */}
      <div className="prediction-info">
        <h3>How it works</h3>
        <p>
          CAIR analyses environmental and road conditions to provide
          an estimated risk level for the selected area.
        </p>
      </div>

    </div>
  );
}

export default RiskPrediction;