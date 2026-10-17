const mongoose = require("mongoose");

const hospitalSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        location: {
            type: {
                type: String,
                enum: ["Point"],
                default: "Point"
            },

            coordinates: {
                type: [Number],
                required: true
            }
        },

        state: {
            type: String,
            default: ""
        },

        district: {
            type: String,
            default: ""
        },

        city: {
            type: String,
            default: ""
        },

        address: {
            type: String,
            default: ""
        },

        pincode: {
            type: String,
            default: ""
        },

        phone: {
            type: String,
            default: ""
        },

        email: {
            type: String,
            default: ""
        },

        website: {
            type: String,
            default: ""
        },

        category: {
            type: String,
            default: "Hospital"
        },

        specializations: {
            type: [String],
            default: []
        },

        emergency: {
            available: {
                type: Boolean,
                default: false
            },

            traumaCenter: {
                type: Boolean,
                default: false
            },

            ambulance: {
                type: Boolean,
                default: false
            }
        },

        capacity: {
            totalBeds: {
                type: Number,
                default: 0
            },

            availableBeds: {
                type: Number,
                default: 0
            },

            totalICUBeds: {
                type: Number,
                default: 0
            },

            availableICUBeds: {
                type: Number,
                default: 0
            }
        },

        operationalStatus: {
            type: String,
            enum: [
                "OPEN",
                "CLOSED",
                "EMERGENCY_ONLY",
                "UNKNOWN"
            ],
            default: "UNKNOWN"
        },

        source: {
            type: String,
            default: ""
        },

        lastVerifiedAt: {
            type: Date,
            default: null
        }
    },

    {
        timestamps: true
    }
);

hospitalSchema.index({
    location: "2dsphere"
});

module.exports = mongoose.model(
    "Hospital",
    hospitalSchema
);