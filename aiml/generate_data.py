
import numpy as np
import pandas as pd

# Demo dataset only — real accident data nahi
rng = np.random.default_rng(42)
rows = []

# Normal movement samples
for _ in range(1000):
    ax, ay, az = rng.normal(0, 1.5, 3)
    gx, gy, gz = rng.normal(0, 15, 3)
    rows.append([ax, ay, az, gx, gy, gz, 0])

# Simulated high-impact samples
for _ in range(300):
    ax, ay, az = rng.normal(0, 8, 3)
    gx, gy, gz = rng.normal(0, 90, 3)
    rows.append([ax, ay, az, gx, gy, gz, 1])

df = pd.DataFrame(
    rows,
    columns=[
        "ax", "ay", "az",
        "gx", "gy", "gz",
        "accident"
    ]
)

df = df.sample(frac=1, random_state=42)
df.to_csv("sensor_data.csv", index=False)

print("Dataset created!")
print(df["accident"].value_counts())
print(df.head())
