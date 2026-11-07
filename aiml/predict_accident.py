
import joblib
import pandas as pd

MODEL_PATH = "cair_accident_model.joblib"
FEATURES = ["ax", "ay", "az", "gx", "gy", "gz"]

model = joblib.load(MODEL_PATH)

def predict_accident(ax, ay, az, gx, gy, gz):
    sensor_data = pd.DataFrame(
        [[ax, ay, az, gx, gy, gz]],
        columns=FEATURES
    )

    prediction = int(model.predict(sensor_data)[0])
    probabilities = model.predict_proba(sensor_data)[0]

    impact_probability = float(probabilities[1])

    status = "POSSIBLE IMPACT" if prediction == 1 else "NORMAL"

    return {
        "status": status,
        "prediction": prediction,
        "impact_probability": round(impact_probability * 100, 2)
    }

if __name__ == "__main__":
    print("CAIRS AI Accident Detection")
    print("Enter values: ax, ay, az, gx, gy, gz")

    try:
        values = input("Sensor values: ").strip().split(",")

        if len(values) != 6:
            raise ValueError("Exactly 6 values are required.")

        ax, ay, az, gx, gy, gz = map(float, values)

        result = predict_accident(ax, ay, az, gx, gy, gz)

        print("\nAI Result:", result["status"])
        print("Prediction:", result["prediction"])
        print("Model impact score:", 
              f'{result["impact_probability"]}%')

    except ValueError as error:
        print("Invalid input:", error)
