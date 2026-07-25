const express = require("express");

const {
  addDoctor,
  getDoctors,
  getDoctorById,
} = require("../controllers/doctorController");

const router = express.Router();

// Add Doctor
router.post("/add", addDoctor);

// Get All Doctors
router.get("/", getDoctors);

// Get Doctor By ID
router.get("/:id", getDoctorById);

module.exports = router;