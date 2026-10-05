const mongoose = require("mongoose");

const hospitalSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        state: {
            type: String,
            default: "",
            trim: true,
        },

        district: {
            type: String,
            default: "",
            trim: true,
        },

        city: {
            type: String,
            default: "",
            trim: true,
        },

        address: {
            type: String,
            default: "",
        },

        pincode: {
            type: String,
            default: "",
        },

        category: {
            type: String,
            default: "Hospital",
        },

        specialization: {
            type: [String],
            default: [],
        },

        phone: {
            type: String,
            default: "",
        },

        email: {
            type: String,
            default: "",
        },

        website: {
            type: String,
            default: "",
        },

        latitude: {
            type: Number,
            default: null,
        },

        longitude: {
            type: Number,
            default: null,
        },

        emergencySuitable: {
            type: Boolean,
            default: false,
        },

        specialized: {
            type: Boolean,
            default: false,
        },

        source: {
            type: String,
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

hospitalSchema.index({
    state: 1,
    district: 1,
});

hospitalSchema.index({
    latitude: 1,
    longitude: 1,
});

hospitalSchema.index({
    name: 1,
});

module.exports = mongoose.model(
    "Hospital",
    hospitalSchema
);