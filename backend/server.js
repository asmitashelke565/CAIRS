const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// ==================== MIDDLEWARE ====================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==================== TEST ROUTE ====================

app.get("/test", (req, res) => {
    res.status(200).send("CAIR Backend is working!");
});

// ==================== HOME ROUTE ====================

app.get("/", (req, res) => {
    res.status(200).send("CAIR Backend is running!");
});

// ==================== MONGODB CONNECTION ====================

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully ✅");
    })
    .catch((error) => {
        console.error("MongoDB connection failed ❌");
        console.error(error.message);
    });

// ==================== SERVER ====================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`CAIR Backend running on http://localhost:${PORT}`);
});