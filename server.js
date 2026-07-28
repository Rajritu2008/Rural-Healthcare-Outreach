const express = require("express");
const dotenv = require("dotenv");
const dns = require("dns");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();

dns.setServers(["8.8.8.8", "8.8.4.4"]);
console.log("Using DNS:", dns.getServers());

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/doctors", require("./routes/doctorRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));

app.get("/", (req, res) => {
  res.send("🚀 Rural Healthcare API is Running...");
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
  });
};

startServer();