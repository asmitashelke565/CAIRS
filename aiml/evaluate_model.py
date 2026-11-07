
import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

# Load dataset and trained model
data = pd.read_csv("sensor_data.csv")
model = joblib.load("cair_accident_model.joblib")

features = ["ax", "ay", "az", "gx", "gy", "gz"]
X = data[features]
y = data["accident"]

# Use the same split settings as training
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# Evaluate on held-out test data
predictions = model.predict(X_test)

print("Accuracy:", round(accuracy_score(y_test, predictions) * 100, 2), "%")
print("\nConfusion Matrix:")
print(confusion_matrix(y_test, predictions))

print("\nClassification Report:")
print(classification_report(
    y_test,
    predictions,
    target_names=["Normal", "Impact"],
    zero_division=0
))
