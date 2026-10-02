const express = require("express");
const Emergency = require("../models/Emergency");

const router = express.Router();

// Create emergency request
router.post("/", async (req, res) => {
    try {
        const {
            userId,
            name,
            phone,
            latitude,
            longitude,
        } = req.body;

        if (
            latitude === undefined ||
            longitude === undefined
        ) {
            return res.status(400).json({
                message: "Location is required",
            });
        }

        const emergency = await Emergency.create({
            userId,
            name,
            phone,
            latitude,
            longitude,
        });

        res.status(201).json({
            message: "Emergency request created successfully",
            emergency,
        });
    } catch (error) {
        console.error("Emergency API error:", error);

        res.status(500).json({
            message: "Failed to create emergency request",
        });
    }
});
// Get all emergency requests
router.get("/", async (req, res) => {
    try {
        const emergencies = await Emergency.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            emergencies,
        });
    } catch (error) {
        console.error(
            "Get emergencies error:",
            error
        );

        res.status(500).json({
            message: "Failed to fetch emergency requests",
        });
    }
});
// Resolve emergency request
router.patch("/:id/resolve", async (req, res) => {
    try {
        const emergency = await Emergency.findByIdAndUpdate(
            req.params.id,
            { status: "RESOLVED" },
            { new: true }
        );

        if (!emergency) {
            return res.status(404).json({
                message: "Emergency request not found",
            });
        }

        res.status(200).json({
            message: "Emergency resolved successfully",
            emergency,
        });
    } catch (error) {
        console.error(
            "Resolve emergency error:",
            error
        );

        res.status(500).json({
            message: "Failed to resolve emergency",
        });
    }
});

module.exports = router;