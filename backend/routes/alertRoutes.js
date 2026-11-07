const express = require("express");
const router = express.Router();

const EmergencyContact = require("../models/EmergencyContact");

// POST: Send accident alert to family contacts
router.post("/family-alert", async (req, res) => {
    try {
        const { userId, location, totalG } = req.body;

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User ID is required"
            });
        }

        // Find all emergency contacts for this user
        const contacts = await EmergencyContact.find({ userId });

        if (contacts.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No emergency contacts found"
            });
        }

        const alertMessage =
            `🚨 CAIR EMERGENCY ALERT!\n\n` +
            `A possible accident has been detected.\n` +
            `Impact Level: ${totalG || "Unknown"} G\n` +
            `Location: ${location || "Location not available"}\n\n` +
            `Please contact the person immediately.`;

        // For now, show the alert in backend terminal
        contacts.forEach((contact) => {
            console.log("\n==============================");
            console.log("EMERGENCY ALERT");
            console.log("To:", contact.name);
            console.log("Phone:", contact.phone);
            console.log(alertMessage);
            console.log("==============================\n");
        });

        return res.json({
            success: true,
            message: "Emergency alert triggered successfully",
            contacts: contacts.map(contact => ({
                name: contact.name,
                phone: contact.phone,
                relation: contact.relation
            })),
            alertMessage
        });

    } catch (error) {
        console.error("Family alert error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to trigger emergency alert"
        });
    }
});

module.exports = router;