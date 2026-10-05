
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const contactRoutes = require("./routes/contactRoutes");

const emergencyRoutes = require("./routes/emergencyRoutes");
const hospitalRoutes = require("./routes/hospitalRoutes");

const app = express();

// ==================== DATABASE ====================

connectDB();

// ==================== MIDDLEWARE ====================

app.use(cors());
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

// ==================== API ROUTES ====================

app.use("/api/auth", authRoutes);
app.use("/api/emergency", emergencyRoutes);
app.use("/api/hospital", hospitalRoutes);
app.use("/api/contacts", contactRoutes);

// ==================== SERVER ====================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`CAIR Backend running on http://localhost:${PORT}`);
});
