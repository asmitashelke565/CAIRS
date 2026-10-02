const mongoose = require("mongoose");

const emergencySchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: false,
        },

        name: {
            type: String,
            required: false,
        },

        phone: {
            type: String,
            required: false,
        },

        latitude: {
            type: Number,
            required: true,
        },

        longitude: {
            type: Number,
            required: true,
        },

        status: {
            type: String,
            enum: ["ACTIVE", "RESOLVED"],
            default: "ACTIVE",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Emergency", emergencySchema);