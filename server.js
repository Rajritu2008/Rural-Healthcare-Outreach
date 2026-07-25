const express = require("express");
const dotenv = require("dotenv");
const dns = require("dns");
const connectDB = require("./config/db");

// Force Google DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);
console.log("Using DNS:", dns.getServers());

// Load Environment Variables
dotenv.config();

// Connect Database
connectDB();

// Routes
const authRoutes = require("./routes/authRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");

// Create Express App
const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);

// Home Route
app.get("/", (req, res) => {
  res.send("🚀 Rural Healthcare API is Running...");
});

// Server Port
const PORT = process.env.PORT || 3000;

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});