
const express = require("express");
const router = express.Router();
const Sensor = require("../models/Sensor");

// POST: Save sensor data and classify potential impacts
router.post("/", async (req, res) => {
    try {
        const {
            deviceId,
            accelX,
            accelY,
            accelZ,
            totalG
        } = req.body;

        const readings = [accelX, accelY, accelZ, totalG];

        if (
            readings.some(
                value =>
                    typeof value !== "number" ||
                    !Number.isFinite(value)
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid numeric sensor readings are required"
            });
        }

        const IMPACT_THRESHOLD_G = 2.5;
        const FREEFALL_THRESHOLD_G = 0.4;

        let impactDetected = false;
        let impactReason = "Normal";

        if (totalG >= IMPACT_THRESHOLD_G) {
            impactDetected = true;
            impactReason = "Potential sudden impact";
        } else if (totalG <= FREEFALL_THRESHOLD_G) {
            impactDetected = true;
            impactReason = "Potential free-fall";
        }

        const savedSensor = await Sensor.create({
            deviceId: deviceId || "CAIR-ESP32",
            accelX,
            accelY,
            accelZ,
            totalG,
            impactDetected,
            impactReason,
            receivedAt: new Date()
        });

        if (impactDetected) {
            console.log(
                "POTENTIAL IMPACT DETECTED:",
                impactReason,
                "Total G:",
                totalG
            );
        }

        return res.status(201).json({
            success: true,
            message: "Sensor data saved successfully",
            data: savedSensor
        });

    } catch (error) {
        console.error("Sensor save error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to save sensor data"
        });
    }
});

// GET: Latest sensor reading
router.get("/latest", async (req, res) => {
    try {
        const data = await Sensor.findOne()
            .sort({ receivedAt: -1, _id: -1 })
            .lean();

        return res.json({
            success: true,
            data
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch latest sensor data"
        });
    }
});

// GET: Latest 100 sensor readings
router.get("/history", async (req, res) => {
    try {
        const data = await Sensor.find()
            .sort({ receivedAt: -1, _id: -1 })
            .limit(100)
            .lean();

        return res.json({
            success: true,
            count: data.length,
            data
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch sensor history"
        });
    }
});

// GET: Potential impact readings
router.get("/impacts", async (req, res) => {
    try {
        const data = await Sensor.find({
            impactDetected: true
        })
            .sort({ receivedAt: -1, _id: -1 })
            .limit(100)
            .lean();

        return res.json({
            success: true,
            count: data.length,
            data
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch impact history"
        });
    }
});

module.exports = router;
