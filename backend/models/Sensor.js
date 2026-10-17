
const mongoose = require("mongoose");

const sensorSchema = new mongoose.Schema(
    {
        // ESP32 device information
        deviceId: {
            type: String,
            default: "CAIR-ESP32",
            trim: true
        },

        // MPU6050 accelerometer readings in G
        accelX: {
            type: Number,
            required: true
        },

        accelY: {
            type: Number,
            required: true
        },

        accelZ: {
            type: Number,
            required: true
        },

        // Total acceleration magnitude in G
        totalG: {
            type: Number,
            required: true
        },

        // Potential accident/impact classification
        impactDetected: {
            type: Boolean,
            default: false
        },

        impactReason: {
            type: String,
            default: "Normal",
            trim: true
        },

        // Time when sensor data was received
        receivedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

// Export the Sensor model
module.exports = mongoose.model("Sensor", sensorSchema);
