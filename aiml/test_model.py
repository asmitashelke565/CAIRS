
import joblib
import pandas as pd

model = joblib.load("cair_accident_model.joblib")

# Synthetic test input — actual phone sensor reading nahi

# Synthetic impact test — real accident data nahi
sample = pd.DataFrame(
    [[15.0, -12.0, 20.0, 150.0, -120.0, 180.0]],
    columns=["ax", "ay", "az", "gx", "gy", "gz"]
)

prediction = model.predict(sample)[0]
probabilities = model.predict_proba(sample)[0]

print("Prediction:", "Possible impact" if prediction == 1 else "Normal")
print(f"Demo model probability for impact: {probabilities[1] * 100:.2f}%")

