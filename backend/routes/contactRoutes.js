const express = require("express");
const EmergencyContact = require("../models/EmergencyContact");

const router = express.Router();

// ADD CONTACT
router.post("/", async (req, res) => {
    try {
        const { userId, name, phone, relation } = req.body;

        if (!userId || !name || !phone) {
            return res.status(400).json({
                message: "User ID, name and phone are required"
            });
        }

        const contact = await EmergencyContact.create({
            userId,
            name,
            phone,
            relation: relation || "Other"
        });

        res.status(201).json({
            message: "Emergency contact added successfully",
            contact
        });

    } catch (error) {
        console.error("Add contact error:", error);

        res.status(500).json({
            message: "Failed to add emergency contact"
        });
    }
});


// GET ALL CONTACTS
router.get("/:userId", async (req, res) => {
    try {
        const contacts = await EmergencyContact.find({
            userId: req.params.userId
        }).sort({ createdAt: -1 });

        res.json({
            count: contacts.length,
            contacts
        });

    } catch (error) {
        console.error("Get contacts error:", error);

        res.status(500).json({
            message: "Failed to get emergency contacts"
        });
    }
});


// UPDATE CONTACT
router.put("/:id", async (req, res) => {
    try {
        const { name, phone, relation } = req.body;

        const contact = await EmergencyContact.findByIdAndUpdate(
            req.params.id,
            {
                name,
                phone,
                relation
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!contact) {
            return res.status(404).json({
                message: "Emergency contact not found"
            });
        }

        res.json({
            message: "Emergency contact updated successfully",
            contact
        });

    } catch (error) {
        console.error("Update contact error:", error);

        res.status(500).json({
            message: "Failed to update emergency contact"
        });
    }
});


// DELETE CONTACT
router.delete("/:id", async (req, res) => {
    try {
        const contact = await EmergencyContact.findByIdAndDelete(
            req.params.id
        );

        if (!contact) {
            return res.status(404).json({
                message: "Emergency contact not found"
            });
        }

        res.json({
            message: "Emergency contact deleted successfully"
        });

    } catch (error) {
        console.error("Delete contact error:", error);

        res.status(500).json({
            message: "Failed to delete emergency contact"
        });
    }
});

module.exports = router;