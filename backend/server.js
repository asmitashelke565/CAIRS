const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const emergencyRoutes = require("./routes/emergencyRoutes");
const hospitalRoutes = require("./routes/hospitalRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

// ==================== DATABASE ====================
connectDB();

// ==================== MIDDLEWARE ====================
app.use(cors());
app.use(express.json());

// ==================== API ROUTES ====================
app.use("/api/auth", authRoutes);
app.use("/api/emergency", emergencyRoutes);
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/contacts", contactRoutes);

// ==================== HOME ROUTE ====================
app.get("/", (req, res) => {
    res.json({
        message: "CAIR Backend is working!"
    });
});

// ==================== SERVER ====================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`CAIR Backend running on http://localhost:${PORT}`);
});