const express = require("express");

const {
  bookAppointment,
  getMyAppointments,
  getDoctorAppointments,
} = require("../controllers/appointmentController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Book Appointment
router.post("/book", authMiddleware, bookAppointment);

// Patient Appointments
router.get("/my", authMiddleware, getMyAppointments);

// Doctor Dashboard
router.get("/doctor", authMiddleware, getDoctorAppointments);

module.exports = router;