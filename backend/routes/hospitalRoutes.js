const express = require("express");

const router = express.Router();

// Test hospital route
router.get("/", async (req, res) => {
    try {
        res.status(200).json({
            message: "Hospital route is working",
            count: 0,
            hospitals: []
        });
    } catch (error) {
        console.error("Hospital route error:", error);

        res.status(500).json({
            message: "Hospital route failed"
        });
    }
});

module.exports = router;