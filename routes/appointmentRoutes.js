const express = require("express");

const {
  bookAppointment,
  getMyAppointments,
  getDoctorAppointments,
  updateAppointmentStatus,
  cancelAppointment,
} = require("../controllers/appointmentController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ==============================
// Book Appointment
// ==============================
router.post("/book", authMiddleware, bookAppointment);

// ==============================
// Patient Appointments
// ==============================
router.get("/my", authMiddleware, getMyAppointments);

// ==============================
// Doctor Dashboard
// ==============================
router.get("/doctor", authMiddleware, getDoctorAppointments);

// ==============================
// Update Appointment Status
// ==============================
router.put("/:id/status", authMiddleware, updateAppointmentStatus);

// ==============================
// Cancel Appointment
// ==============================
router.delete("/:id", authMiddleware, cancelAppointment);

module.exports = router;