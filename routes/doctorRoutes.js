const express = require("express");

const {
  addDoctor,
  getDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
} = require("../controllers/doctorController");

const router = express.Router();

// Add Doctor
router.post("/add", addDoctor);

// Get All Doctors
router.get("/", getDoctors);

// Get Doctor By ID
router.get("/:id", getDoctorById);

// Update Doctor
router.put("/:id", updateDoctor);

// Delete Doctor
router.delete("/:id", deleteDoctor);

module.exports = router;